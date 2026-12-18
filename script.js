// البحث وتصنيف المحلات
const category = document.getElementById("category");
const search = document.getElementById("search");
const params = new URLSearchParams(location.search);
if (category && search) {
    const selected = params.get("category");
    if (["shopping","food","fun"].includes(selected)) category.value = selected;
    function filterStores() {
        const keyword = search.value.trim().toLowerCase();
        let count = 0;
        document.querySelectorAll(".store").forEach(store => {
            const show = store.dataset.name.toLowerCase().includes(keyword) &&
                (category.value === "all" || category.value === store.dataset.category);
            store.hidden = !show;
            if (show) count++;
        });
        document.getElementById("empty").hidden = count !== 0;
    }
    category.addEventListener("change", filterStores);
    search.addEventListener("input", filterStores);
    filterStores();
}
// نموذج تخطيط الزيارة
const form = document.getElementById("visitForm");
if (form) {
    const interest = document.getElementById("interest");
    const visitors = document.getElementById("visitors");
    const period = document.getElementById("period");
    const result = document.getElementById("result");
    const selected = params.get("interest");
    if (["shopping","food","fun"].includes(selected)) interest.value = selected;
    const plans = {
        shopping: "ابدأ بجولة بين محلات الأزياء والأحذية ثم استرح في المقهى.",
        food: "اختر مطعماً من الدليل واستمتع بوجبتك مع الأصدقاء.",
        fun: "استكشف منطقة الألعاب أو تحقق من برنامج السينما."
    };
    form.addEventListener("input", () => result.hidden = true);
    form.addEventListener("change", () => result.hidden = true);
    form.addEventListener("submit", event => {
        event.preventDefault();
        result.textContent = "✓ خطة زيارة تجريبية\nعدد الزوار: " + visitors.value +
            "\nالوقت المفضل: " + period.value + "\n" +
            plans[interest.value] + "\nليست حجزاً حقيقياً.";
        result.hidden = false;
    });
}
