from flask import Flask, render_template

app = Flask(__name__)

# =========================
# DATA (RECIPES)
# =========================
recipes = [
    {
        "id": 1,
        "title": "الكسكس المغربي",
        "country": "المغرب",
        "category": "طبق رئيسي",
        "time": "90 دقيقة",
        "difficulty": "متوسط",
        "image": "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop",
        "ingredients": [
            "سميد الكسكس", "جزر", "كوسة", "قرع", "حمص", "بصل", "لحم أو دجاج", "توابل مغربية"
        ],
        "steps": [
            "تحضير مرق الخضر واللحم مع التوابل.",
            "تبخير الكسكس مرتين أو ثلاث مرات.",
            "تقديم الكسكس في طبق كبير مع الخضر والمرق.",
            "يقدم ساخناً."
        ]
    },
    {
        "id": 2,
        "title": "طاجين الدجاج بالزيتون",
        "country": "المغرب",
        "category": "طاجين",
        "time": "60 دقيقة",
        "difficulty": "سهل",
        "image": "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
        "ingredients": [
            "دجاج", "زيتون", "حامض مرقد", "بصل", "ثوم", "قزبر ومعدنوس", "زيت الزيتون", "توابل"
        ],
        "steps": [
            "تشويح البصل والثوم.",
            "إضافة الدجاج والتوابل.",
            "إضافة الماء والطهي حتى ينضج.",
            "إضافة الزيتون والحامض المرقد في الأخير."
        ]
    },
    {
        "id": 3,
        "title": "الحريرة المغربية",
        "country": "المغرب",
        "category": "شوربة",
        "time": "45 دقيقة",
        "difficulty": "متوسط",
        "image": "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
        "ingredients": ["طماطم", "عدس", "حمص", "كرفس", "بصل", "شعرية", "توابل"],
        "steps": [
            "خلط الطماطم مع البصل والكرفس.",
            "إضافة العدس والحمص.",
            "الطهي حتى تنضج المكونات.",
            "إضافة الشعرية والتدويرة."
        ]
    },
    {
        "id": 4,
        "title": "Schnitzel",
        "country": "ألمانيا",
        "category": "طبق رئيسي",
        "time": "30 دقيقة",
        "difficulty": "سهل",
        "image": "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
        "ingredients": ["شرائح لحم", "بيض", "دقيق", "بقسماط", "ملح", "فلفل"],
        "steps": [
            "تتبيل اللحم.",
            "تمريره في الدقيق ثم البيض ثم البقسماط.",
            "قليه حتى يصبح ذهبياً.",
            "يقدم مع البطاطس."
        ]
    },
    {
        "id": 5,
        "title": "Bratwurst",
        "country": "ألمانيا",
        "category": "نقانق",
        "time": "20 دقيقة",
        "difficulty": "سهل",
        "image": "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
        "ingredients": ["نقانق ألمانية", "خردل", "خبز", "بصل"],
        "steps": [
            "شوي النقانق.",
            "تقديمها مع الخبز والخردل.",
            "إضافة البصل حسب الرغبة."
        ]
    },
    {
        "id": 6,
        "title": "Black Forest Cake",
        "country": "ألمانيا",
        "category": "حلويات",
        "time": "50 دقيقة",
        "difficulty": "صعب",
        "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",
        "ingredients": ["كيك شوكولاتة", "كريمة", "كرز", "شوكولاتة"],
        "steps": [
            "تحضير طبقات الكيك.",
            "إضافة الكريمة والكرز.",
            "تزيين بالشوكولاتة."
        ]
    }
]

# =========================
# CUISINES
# =========================
cuisines = [
    {
        "name": "المطبخ المغربي",
        "image": "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop",
        "description": "مطبخ غني يجمع بين الأمازيغي والعربي والأندلسي.",
        "highlights": [
            "الكسكس طبق أساسي",
            "الطاجين أشهر الأطباق",
            "الحريرة في رمضان",
            "الشاي بالنعناع"
        ]
    },
    {
        "name": "المطبخ الألماني",
        "image": "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=1200&auto=format&fit=crop",
        "description": "مطبخ يعتمد على اللحوم والبطاطس والنقانق.",
        "highlights": [
            "أنواع كثيرة من النقانق",
            "خبز متنوع",
            "حلويات مشهورة",
            "ثقافة طعام قوية"
        ]
    }
]

# =========================
# ROUTE
# =========================
@app.route("/")
def home():
    return render_template(
        "index.html",
        recipes=recipes,
        cuisines=cuisines
    )

# =========================
# RUN
# =========================
if __name__ == "__main__":
    app.run(debug=True)