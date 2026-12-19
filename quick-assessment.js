(function () {
  const widgetHTML = `
    <!-- دکمه شناور فرم ارزیابی سریع (پایین-راست بدون تداخل با دکمه تماس) -->
    <button
      id="hgQuickAssessBtn"
      type="button"
      onclick="openQuickAssessment()"
      class="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-brand-700 hover:bg-brand-800 text-white text-xs font-black shadow-2xl border border-white/20 transition transform hover:scale-105 cursor-pointer"
    >
      <span class="w-2 h-2 rounded-full bg-skybrand-400 animate-pulse"></span>
      <span>فرم ارزیابی سریع</span>
    </button>

    <!-- پاپ‌آپ (مودال) فرم ارزیابی اولیه یک‌مرحله‌ای -->
    <div
      id="hgQuickAssessModal"
      class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-brand-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div class="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onclick="closeQuickAssessment()"
          aria-label="بستن"
          class="absolute top-5 left-5 w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-brand-900 flex items-center justify-center text-sm font-bold transition"
        >
          ✕
        </button>

        <div class="mb-5">
          <span class="inline-block px-2.5 py-1 rounded-full bg-sky-50 text-brand-700 text-[11px] font-extrabold">
            ارزیابی اولیه رایگان
          </span>
          <h3 class="text-lg font-black text-brand-900 mt-1.5">فرم ارزیابی سریع شرایط ویزا</h3>
          <p class="text-xs text-slate-500 mt-1 leading-relaxed">
            مشخصات خود را در ۳۰ ثانیه ثبت کنید تا کارشناسان ستاره هفت گنج در اسرع وقت با شما تماس بگیرند.
          </p>
        </div>

        <form id="hgQuickAssessForm" class="space-y-3.5">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">نام و نام خانوادگی *</label>
              <input name="fullName" type="text" required placeholder="مثلاً: سارا محمدی"
                class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs focus:border-brand-700 focus:bg-white focus:outline-none">
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">شماره تماس *</label>
              <input name="phone" type="tel" required placeholder="0912XXXXXXX" dir="ltr"
                class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-right focus:border-brand-700 focus:bg-white focus:outline-none">
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">کشور مقصد</label>
              <select name="destination"
                class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-brand-700 focus:bg-white focus:outline-none">
                <option value="شینگن">شینگن (اروپا)</option>
                <option value="کانادا">کانادا</option>
                <option value="انگلیس">انگلیس (UK)</option>
                <option value="استرالیا">استرالیا</option>
                <option value="نامشخص">نیاز به راهنمایی</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">هدف سفر</label>
              <select name="purpose"
                class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-brand-700 focus:bg-white focus:outline-none">
                <option value="توریستی">سفر و گردشگری</option>
                <option value="دیدار خانواده">دیدار عزیزان</option>
                <option value="رفع ریجکتی">بررسی ریجکتی</option>
                <option value="تجاری">تجاری / نمایشگاه</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">مدرک تحصیلی</label>
              <select name="education"
                class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-brand-700 focus:bg-white focus:outline-none">
                <option value="کارشناسی">کارشناسی</option>
                <option value="کارشناسی ارشد">کارشناسی ارشد</option>
                <option value="دکتری">دکتری</option>
                <option value="دیپلم / فوق‌دیپلم">دیپلم / فوق‌دیپلم</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">وضعیت شغلی</label>
              <select name="job"
                class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-800 focus:border-brand-700 focus:bg-white focus:outline-none">
                <option value="کارمند با بیمه">کارمند با بیمه</option>
                <option value="صاحب کسب‌وکار / شرکت">صاحب کسب‌وکار / جواز</option>
                <option value="شغل آزاد">شغل آزاد</option>
                <option value="بازنشسته / دانشجو">بازنشسته / دانشجو</option>
              </select>
            </div>
          </div>

          <button type="submit"
            class="w-full py-3.5 rounded-xl bg-skybrand-500 hover:bg-skybrand-600 text-white text-xs font-black shadow-md transition cursor-pointer">
            ثبت فرم و دریافت تماس مشاور
          </button>

          <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>تماس مستقیم دفتر:</span>
            <a href="tel:02188178219" class="font-extrabold text-brand-700 hover:underline" dir="ltr">021-88178219</a>
          </div>
          <p class="text-[10px] text-center text-slate-400">
            سابقه ریجکتی دارید؟ <a href="rejection.html" class="text-rose-600 font-bold hover:underline">ورود به فرم تخصصی ریجکتی و آپلود مدارک</a>
          </p>
        </form>

        <!-- پیام موفقیت پس از ارسال -->
        <div id="hgQuickAssessSuccess" class="hidden py-4 text-center space-y-3">
          <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl font-black mx-auto">✓</div>
          <div class="text-base font-black text-emerald-800">اطلاعات شما با موفقیت ثبت شد</div>
          <p class="text-xs text-slate-600 leading-6">
            درخواست ارزیابی اولیه شما برای دپارتمان ویزای ستاره هفت گنج ارسال شد. همکاران ما در ساعات اداری با شما تماس می‌گیرند.
          </p>
          <button type="button" onclick="closeQuickAssessment()"
            class="px-6 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold transition">
            بستن پنجره
          </button>
        </div>
      </div>
    </div>
  `;

  function initQuickAssessment() {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = widgetHTML;
    document.body.appendChild(wrapper);

    const modal = document.getElementById('hgQuickAssessModal');
    const form = document.getElementById('hgQuickAssessForm');
    const successBox = document.getElementById('hgQuickAssessSuccess');

    window.openQuickAssessment = function () {
      form.classList.remove('hidden');
      successBox.classList.add('hidden');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    };

    window.closeQuickAssessment = function () {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    };

    modal.addEventListener('click', (e) => {
      if (e.target === modal) window.closeQuickAssessment();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        window.closeQuickAssessment();
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const leadData = {
        fullName: formData.get('fullName'),
        phone: formData.get('phone'),
        destination: formData.get('destination'),
        purpose: formData.get('purpose'),
        education: formData.get('education'),
        job: formData.get('job'),
        pageUrl: window.location.href,
        createdAt: new Date().toISOString()
      };

      // در فاز اتصال به CRM، کافی است این داده با fetch به آدرس Webhook شما ارسال شود:
      console.log('HaftGanj Quick Lead:', leadData);

      form.reset();
      form.classList.add('hidden');
      successBox.classList.remove('hidden');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuickAssessment);
  } else {
    initQuickAssessment();
  }
})();