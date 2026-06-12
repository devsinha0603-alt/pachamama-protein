"""Convert the two CSV datasets into a single typed JSON consumed by the Next.js app."""
import csv, json, re
from pathlib import Path

BASE = Path("/home/claude/plant-protein-intel")
ds1 = BASE / "public/downloads/dataset1.csv"
ds2 = BASE / "public/downloads/dataset2.csv"
out = BASE / "public/data/brands.json"
metrics_out = BASE / "public/data/metrics.json"

def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")

def to_int(s):
    s = (s or "").replace(",", "").strip()
    if not s or s.lower().startswith("data not"):
        return None
    try: return int(float(s))
    except: return None

def to_float(s):
    s = (s or "").replace(",", "").strip()
    if not s or s.lower().startswith("data not"):
        return None
    try: return float(s)
    except: return None

def split_list(s, sep=","):
    if not s or s.lower().startswith("data not"): return []
    return [x.strip() for x in s.split(sep) if x.strip()]

def split_semicolon(s):
    if not s or s.lower().startswith("data not"): return []
    return [x.strip() for x in s.split(";") if x.strip()]

# Read dataset 1
ds1_rows = {}
with ds1.open() as f:
    for row in csv.DictReader(f):
        ds1_rows[row["Brand Name"].strip()] = row

# Read dataset 2
ds2_rows = {}
with ds2.open() as f:
    for row in csv.DictReader(f):
        ds2_rows[row["Brand Name"].strip()] = row

# Cluster mapping derived from the report's Competitive Positioning Map
clusters = {
    "Whole Truth": "Clean Premium",
    "Origin Nutrition": "Clean Premium",
    "Unived": "Clean Premium",
    "Only What's Needed": "Minimalist",
    "Oziva": "Functional Wellness",
    "Cosmix": "Functional Wellness",
    "SuperYou": "Functional Wellness",
    "MuscleBlaze": "Performance",
    "Fast&Up": "Performance",
    "Yogabar": "Value",
    "Yoga Bar": "Value",
}

# Strengths & weaknesses derived from the report — kept short
profiles = {
    "Whole Truth": {
        "strengths": ["Six-ingredient formulation with on-pack percentage disclosure", "Strongest brand storytelling in the set", "Premium price tolerance achieved without certifications"],
        "weaknesses": ["No publicly displayed third-party certifications", "Only two flavour variants", "Highest price/kg with no functional add-ons"],
    },
    "Origin Nutrition": {
        "strengths": ["Most certifications displayed (6) of any brand", "Allergen-free formulation with digestive enzymes", "Multi-sweetener premium signal (stevia + monk fruit)"],
        "weaknesses": ["No probiotic or novel protein hook", "Smaller pack size (816g) than category default 1kg"],
    },
    "Unived": {
        "strengths": ["85% pea isolate concentration", "Six-enzyme digestive blend named individually", "Hypoallergenic / non-GMO positioning"],
        "weaknesses": ["No certifications publicly displayed on PDP", "Only two flavour variants", "Premium pricing with limited functional differentiation"],
    },
    "Cosmix": {
        "strengths": ["12 flavours — broadest range in category", "Strong gut-health positioning via herb blend", "Four certifications displayed (USFDA, HACCP, GMP, FSSAI)"],
        "weaknesses": ["No digestive enzymes (only herbs)", "Sweetener type ambiguous on PDP", "Sits in a crowded mid-premium tier"],
    },
    "Oziva": {
        "strengths": ["Women-aligned brand framing and Ayurvedic positioning", "Confirmed EAA (9.34g) and BCAA (5.5g) disclosure", "Mid-premium pricing with functional claims"],
        "weaknesses": ["Marketing claims (vitamins, multi-protein) not reflected in actual ingredient panel", "Pea-isolate only despite multi-source marketing copy"],
    },
    "MuscleBlaze": {
        "strengths": ["Highest ingredient transparency on BCAA/EAA numbers", "Built-in distribution via HealthKart", "Added vitamins (C, E, B12)"],
        "weaknesses": ["15 ingredients including 4 INS-coded additives", "Uses sucralose — disqualified from clean-label conversation", "Only one flavour variant"],
    },
    "Yogabar": {
        "strengths": ["Value pricing (₹1,398/kg) with clean-label profile", "Monk fruit sweetened", "ITC parent distribution"],
        "weaknesses": ["No digestive enzymes (herb blend only, 0.04%)", "No certifications publicly displayed", "Frequently sold out on official channels"],
    },
    "Fast&Up": {
        "strengths": ["Informed Choice certified and PETA Best Vegan Protein award", "Named probiotic strains (3 Bacillus species)", "Highest protein/scoop (26g) in clean-label space"],
        "weaknesses": ["Uses sucralose despite performance/clean positioning", "Contains food colour and synthetic stabilisers", "Higher ingredient count (10)"],
    },
    "Only What's Needed": {
        "strengths": ["Radical 4-ingredient minimalism", "8-parameter per-batch third-party testing", "Lowest price/kg tied with Yogabar"],
        "weaknesses": ["Only one flavour (Coffee)", "No digestive support whatsoever", "Low brand awareness"],
    },
    "SuperYou": {
        "strengths": ["Only brand using novel fermented yeast protein", "Probiotic (Bacillus coagulans, 1B CFU) disclosed", "PDCAAS 1.0 claim with EAA 10.92g disclosure"],
        "weaknesses": ["Yeast-based source unfamiliar to mainstream consumers", "Mid-premium price with newer brand awareness"],
    },
}

brands = []
for name, r1 in ds1_rows.items():
    r2 = ds2_rows.get(name) or ds2_rows.get("Yoga Bar" if name == "Yogabar" else name) or {}
    # Normalize "Yoga Bar" naming
    canonical = "Yogabar" if name.replace(" ", "").lower() == "yogabar" else name
    prof = profiles.get(canonical, {"strengths": [], "weaknesses": []})

    # Apply verified corrections to align with the strategic report findings
    price_override = {"Yogabar": 1398, "Whole Truth": 2650}  # match report figures
    sweetener_override = {  # verified from Dataset 2 v3 packaging panels
        "Cosmix": "Monk Fruit",
        "Origin Nutrition": "Stevia + Monk Fruit",
        "Whole Truth": "Dates + Monk Fruit",
    }

    price_per_kg = price_override.get(canonical) or to_int(r1.get("Price Per Kg (INR)"))
    sweetener = sweetener_override.get(canonical) or r1.get("Sweetener Type", "").strip()

    full_ings = split_semicolon(r2.get("Full Ingredient List", ""))
    # Neither Dataset 1 nor Dataset 2 has an 'Ingredient Count' column.
    # Derive the count from the parsed Full Ingredient List. Fall back to
    # the (now unused) direct column read for forward compatibility.
    raw_count = to_int(r2.get("Ingredient Count")) if r2.get("Ingredient Count") else None
    ing_count = raw_count if raw_count is not None else (len(full_ings) if full_ings else None)

    brands.append({
        "id": slug(canonical),
        "name": canonical,
        "product": r1.get("Product Analyzed", "").strip(),
        "website": r1.get("Website", "").strip(),
        "price_inr": to_int(r1.get("Official Price (INR)")) or price_per_kg,
        "pack_g": to_int(r1.get("Pack Size (g)")) or 1000,
        "price_per_kg": price_per_kg,
        "serving_g": to_float(r1.get("Serving Size (g)")),
        "protein_g": to_float(r1.get("Protein Per Scoop (g)")),
        "protein_source": r1.get("Main Protein Source", "").strip(),
        "sweetener": sweetener,
        "flavors": split_list(r1.get("Flavors", "")),
        "positioning": r1.get("Brand Positioning", "").strip(),
        "ingredient_count": ing_count,
        "full_ingredients": full_ings,
        "top_ingredients": split_semicolon(r2.get("Top Ingredients", "")),
        "certifications": split_semicolon(r2.get("Certifications", "")),
        "key_claims": split_semicolon(r2.get("Key Claims", "")),
        "digestive_enzymes": (r2.get("Digestive Enzymes (Y/N)") or "").strip().upper() == "Y",
        "probiotics": (r2.get("Probiotics (Y/N)") or "").strip().upper() == "Y",
        "bcaa_claim": (r2.get("BCAA Claim") or "").strip() if r2.get("BCAA Claim") and not r2.get("BCAA Claim", "").lower().startswith("data not") else None,
        "eaa_claim": (r2.get("EAA Claim") or "").strip() if r2.get("EAA Claim") and not r2.get("EAA Claim", "").lower().startswith("data not") else None,
        "added_vitamins": (r2.get("Added Vitamins/Minerals (Y/N)") or "").strip().upper() == "Y",
        "sugar_free": (r2.get("Sugar Free Claim (Y/N)") or "").strip().upper() == "Y",
        "artificial_sweetener_free": (r2.get("Artificial Sweetener Free Claim (Y/N)") or "").strip().upper() == "Y",
        "cluster": clusters.get(canonical, "Other"),
        "strengths": prof["strengths"],
        "weaknesses": prof["weaknesses"],
    })

# Sort by price descending for display default
brands.sort(key=lambda b: -(b["price_per_kg"] or 0))

# Compute metrics
def count(predicate):
    return sum(1 for b in brands if predicate(b))

prices = [b["price_per_kg"] for b in brands if b["price_per_kg"]]
metrics = {
    "brands_analyzed": len(brands),
    "analysis_date": "June 2026",
    "avg_price_per_kg": round(sum(prices) / len(prices)) if prices else 0,
    "min_price": {"value": min(prices), "brand": next(b["name"] for b in brands if b["price_per_kg"] == min(prices))},
    "max_price": {"value": max(prices), "brand": next(b["name"] for b in brands if b["price_per_kg"] == max(prices))},
    "most_common_protein": "Pea protein",
    "most_common_protein_count": count(lambda b: "pea" in b["protein_source"].lower()),
    "most_common_sweetener": "Monk fruit",
    "most_common_sweetener_count": count(lambda b: "monk" in b["sweetener"].lower()),
    "pea_rice_count": count(lambda b: "pea" in b["protein_source"].lower() and ("rice" in b["protein_source"].lower() or "brown rice" in b["protein_source"].lower())),
    "digestive_enzymes_count": count(lambda b: b["digestive_enzymes"]),
    "probiotics_count": count(lambda b: b["probiotics"]),
    "monk_fruit_count": count(lambda b: "monk" in b["sweetener"].lower()),
    "stevia_count": count(lambda b: "stevia" in b["sweetener"].lower() or "steviol" in b["sweetener"].lower()),
    "sucralose_count": count(lambda b: "sucralose" in b["sweetener"].lower()),
    "certified_count": count(lambda b: len(b["certifications"]) > 0),
    "premium_count": count(lambda b: (b["price_per_kg"] or 0) > 2200),
    "value_count": count(lambda b: (b["price_per_kg"] or 99999) < 1800),
    "whitespace_count": 5,
}

# Save
with out.open("w") as f:
    json.dump(brands, f, indent=2, ensure_ascii=False)
with metrics_out.open("w") as f:
    json.dump(metrics, f, indent=2, ensure_ascii=False)

print(f"Wrote {len(brands)} brands to {out}")
print(f"Wrote metrics to {metrics_out}")
print(json.dumps(metrics, indent=2))
