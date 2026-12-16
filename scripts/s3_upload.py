#!/usr/bin/env python3
"""
Plan / upload contest images to S3.  DRY-RUN BY DEFAULT: nothing is uploaded unless --execute is given.

Key layout (same idea as 2026: <year>/<contest>/optimized/<file>):
  s3://<bucket>/<year>/<contest-key>/<group>/optimized/<file>.jpg    full-size image (lightbox, winner)
  s3://<bucket>/<year>/<contest-key>/<group>/thumbnails/<file>.jpg   thumbnail (grid)
  <group> = awards | participant

Local source layout (2023 as it is on the server today):
  <src>/<contest-key>/<group>/<file>.jpg
  <src>/<contest-key>/<group>/thumbs/<file>.jpg

Usage:
  python3 scripts/s3_upload.py --year 2023 --src ~/Documents/Sites/assetwise/photocontest/2023 \
      --awards scripts/data/2023.awards.json
  ... add --execute to really upload (needs `aws` CLI configured, e.g. AWS_PROFILE=...)
Outputs: a console report and <year>-s3-manifest.csv (local file, S3 key, size, status).
"""
import argparse, csv, json, os, subprocess, sys

BUCKET_DEFAULT = "asw-photo-contest"
REGION_DEFAULT = "ap-southeast-7"
CACHE = "public,max-age=31536000,immutable"   # file names contain unique ids -> safe to cache for a year


def referenced(awards):
    """(contest_key, group, file_stem, role) for every image the page uses."""
    for c in awards:
        key = c["key"]
        yield key, "awards", c["winner"]["url"], "winner"
        for a in c.get("awards", []):
            yield key, "awards", a["url"], "award"
        for p in c.get("participant", []):
            yield key, "participant", p["url"], "participant"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--year", required=True)
    ap.add_argument("--src", required=True, help="local folder of that year, e.g. .../photocontest/2023")
    ap.add_argument("--awards", required=True, help="the year's awards.json")
    ap.add_argument("--bucket", default=BUCKET_DEFAULT)
    ap.add_argument("--region", default=REGION_DEFAULT)
    ap.add_argument("--execute", action="store_true", help="really upload (default: plan only)")
    ap.add_argument("--out", help="manifest csv path")
    a = ap.parse_args()

    src = os.path.expanduser(a.src)
    awards = json.load(open(a.awards, encoding="utf-8"))
    rows, problems = [], []
    seen_local = set()

    for key, group, stem, role in referenced(awards):
        for kind, sub, s3sub in (("full", "", "optimized"), ("thumb", "thumbs", "thumbnails")):
            local = os.path.join(src, key, group, sub, stem + ".jpg") if sub else os.path.join(src, key, group, stem + ".jpg")
            s3key = f"{a.year}/{key}/{group}/{s3sub}/{stem}.jpg"
            if os.path.isfile(local):
                seen_local.add(os.path.abspath(local))
                rows.append([local, s3key, os.path.getsize(local), kind, role, "ok"])
            elif kind == "thumb" and role == "winner":
                pass  # winner uses the full image on the page, thumb is optional
            else:
                problems.append(f"MISSING {kind:5} {role:11} {os.path.relpath(local, src)}")
                rows.append([local, s3key, 0, kind, role, "missing"])

    # files on disk that no page references (probably safe to skip, but worth a look)
    unref = []
    for key in sorted(os.listdir(src)):
        kdir = os.path.join(src, key)
        if not os.path.isdir(kdir) or key == "static":
            continue
        for root, _, files in os.walk(kdir):
            for f in files:
                p = os.path.abspath(os.path.join(root, f))
                if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")) and p not in seen_local:
                    unref.append(os.path.relpath(p, src))

    ok = [r for r in rows if r[5] == "ok"]
    total = sum(r[2] for r in ok)
    out = a.out or f"{a.year}-s3-manifest.csv"
    with open(out, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["local_file", "s3_key", "bytes", "kind", "role", "status"])
        w.writerows(rows)

    print(f"Target : s3://{a.bucket}/{a.year}/   (region {a.region})")
    print(f"Source : {src}")
    print(f"Mode   : {'EXECUTE' if a.execute else 'DRY-RUN (nothing is uploaded)'}")
    print(f"Files  : {len(ok)} to upload, {total/1_048_576:.1f} MB "
          f"({sum(1 for r in ok if r[3]=='full')} full, {sum(1 for r in ok if r[3]=='thumb')} thumbs)")
    for k in sorted({r[1].split('/')[1] + '/' + r[1].split('/')[2] for r in ok}):
        n = [r for r in ok if r[1].startswith(f"{a.year}/{k}/")]
        print(f"  {k:55} {len(n):3} files {sum(r[2] for r in n)/1_048_576:7.1f} MB")
    if problems:
        print(f"\n{len(problems)} referenced image(s) NOT found locally:")
        print("\n".join("  " + p for p in problems))
    if unref:
        print(f"\n{len(unref)} local image(s) not referenced by awards.json (skipped):")
        print("\n".join("  " + u for u in unref[:20]) + ("\n  ..." if len(unref) > 20 else ""))
    print(f"\nManifest written: {out}")

    if not a.execute:
        print("\nExample of what --execute would run:")
        if ok:
            r = ok[0]
            print(f"  aws s3 cp '{r[0]}' 's3://{a.bucket}/{r[1]}' --region {a.region} "
                  f"--content-type image/jpeg --cache-control '{CACHE}'")
        return
    if problems:
        sys.exit("Refusing to upload while referenced images are missing. Fix them or edit the manifest first.")
    for i, r in enumerate(ok, 1):
        print(f"[{i}/{len(ok)}] {r[1]}")
        subprocess.run(["aws", "s3", "cp", r[0], f"s3://{a.bucket}/{r[1]}", "--region", a.region,
                        "--content-type", "image/jpeg", "--cache-control", CACHE, "--only-show-errors"], check=True)


if __name__ == "__main__":
    main()
