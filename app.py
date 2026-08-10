from flask import Flask, render_template, request, abort
from data import cuisines, recipes

app = Flask(__name__)


# =========================================================
# HOME
# =========================================================

@app.route("/")
def home():

    search = request.args.get("search", "").strip()
    category = request.args.get("category", "").strip()
    country = request.args.get("country", "").strip()

    # جميع الوصفات
    filtered = recipes

    # البحث بالاسم
    if search:
        filtered = [
            r for r in filtered
            if search.lower() in r["title"].lower()
        ]

    # الفلترة حسب Category
    if category:
        filtered = [
            r for r in filtered
            if r["category"] == category
        ]

    # الفلترة حسب Country
    if country:
        filtered = [
            r for r in filtered
            if r["country"] == country
        ]

    # Categories
    categories = sorted(
        set(
            recipe["category"]
            for recipe in recipes
        )
    )

    # Countries
    countries = sorted(
        set(
            recipe["country"]
            for recipe in recipes
        )
    )

    return render_template(
        "index.html",
        recipes=filtered,
        cuisines=cuisines,
        categories=categories,
        countries=countries,
        total=len(filtered)
    )


# =========================================================
# RECIPE DETAILS
# =========================================================

@app.route("/recipe/<int:id>")
def recipe_details(id):

    recipe = next(
        (
            r for r in recipes
            if r["id"] == id
        ),
        None
    )

    # إذا الوصفة غير موجودة
    if recipe is None:
        abort(404)

    # وصفات مشابهة من نفس البلد
    related = [
        r for r in recipes
        if r["country"] == recipe["country"]
        and r["id"] != recipe["id"]
    ][:4]

    return render_template(
        "recipe.html",
        recipe=recipe,
        related=related
    )


# =========================================================
# ALL CUISINES
# =========================================================

@app.route("/cuisines")
def cuisines_page():

    return render_template(
        "cuisines.html",
        cuisines=cuisines,
        recipes=recipes
    )


# =========================================================
# SINGLE CUISINE
# =========================================================

@app.route("/cuisine/<path:name>")
def cuisine_page(name):

    # تحويل - إلى مسافة
    search_name = name.replace("-", " ").strip()

    # البحث عن المطبخ
    item = next(
        (
            c for c in cuisines
            if c["name"] == search_name
        ),
        None
    )

    # إذا المطبخ غير موجود
    if item is None:
        abort(404)

    # تحديد البلد
    if "المغربي" in item["name"]:
        country = "المغرب"

    elif "الألماني" in item["name"]:
        country = "ألمانيا"

    else:
        country = item.get(
            "country",
            item["name"]
        )

    # جلب وصفات هذا المطبخ فقط
    recipes_list = [
        r for r in recipes
        if r["country"] == country
    ]

    return render_template(
        "cuisine.html",
        cuisine=item,
        recipes=recipes_list
    )


# =========================================================
# ABOUT
# =========================================================

@app.route("/about")
def about():

    return render_template(
        "about.html",
        recipes=recipes,
        cuisines=cuisines
    )


# =========================================================
# CONTACT
# =========================================================

@app.route("/contact")
def contact():

    return render_template(
        "contact.html"
    )


# =========================================================
# 404 ERROR
# =========================================================

@app.errorhandler(404)
def page_not_found(e):

    return render_template(
        "404.html"
    ), 404


# =========================================================
# RUN APPLICATION
# =========================================================

if __name__ == "__main__":

    app.run(
        debug=True
    )