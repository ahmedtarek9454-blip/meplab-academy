import Link from 'next/link';
import { getLocale } from '@/lib/i18n';
import { WHATSAPP } from '@/lib/whatsapp';

export const metadata = {
  title: 'سياسة الخصوصية — MEP LAB',
  description: 'البيانات اللي MEP LAB بيطلبها من الأعضاء، وبيستخدمها في إيه، وإزاي تمسحها.'
};

const ANALYTICS = !!(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID);

export default async function PrivacyPage() {
  const ar = (await getLocale()) === 'ar';
  const wa = WHATSAPP ? `https://wa.me/${WHATSAPP}` : 'https://m.me/MEPLAB.EGY';
  const S = ({ h, children }: { h: string; children: React.ReactNode }) => (
    <section className="border-t border-line py-6">
      <h2 className="text-xl font-bold text-ink">{h}</h2>
      <div className="mt-2 space-y-2 leading-8 text-ink-soft">{children}</div>
    </section>
  );
  return (
    <div className="container-x max-w-3xl py-12">
      <h1 className="display text-[2.2rem] leading-tight md:text-[2.8rem]">{ar ? 'سياسة الخصوصية' : 'Privacy policy'}</h1>
      <p className="mt-3 text-ink-mute">{ar ? 'آخر تحديث: 30 نوفمبر 2026' : 'Last updated: 30 November 2026'}</p>
      {ar ? (
        <div className="mt-8">
          <S h="البيانات اللي بنطلبها">
            <p>لما تعمل حساب: الاسم، والإيميل، والباسورد. الباسورد بيتحفظ متشفّر عند مزوّد الحسابات (Supabase) ومحدش عندنا بيشوفه.</p>
            <p>قبل أول استخدام لأي خدمة: رقم الواتساب، والقسم، والجامعة، والبلد، وسنة التخرج، وإجابة اختيارية عن كورس حضرته معانا قبل كده.</p>
            <p>لو دخلت بحساب جوجل، بناخد من جوجل اسمك وإيميلك وصورة الحساب بس، ومش بنوصل لأي حاجة تانية في حسابك.</p>
          </S>
          <S h="بنستخدمها في إيه">
            <p>عشان ندخّلك خدمات الموقع، ونتواصل معاك بخصوص الكورسات والمشروع الشهري والرخص، ونفهم مين بيستخدم الموقع عشان نطوّره. بيانات الأعضاء بتتسجل كمان في شيت خاص بإدارة MEP LAB.</p>
            <p>مش بنبيع بياناتك ومش بنديها لأي جهة تانية.</p>
          </S>
          <S h="الـ CV">
            <p>الـ CV بيتحفظ على حسابك بس لو رفعته بنفسك في البروفايل، وتقدر تمسحه في أي وقت من نفس الصفحة.</p>
            <p>بعد كل فحص بنحفظ نتيجة من غير نص الـ CV ومن غير اسمك أو بيانات التواصل: التخصص والدرجة والمهارات، عشان نحسّن دقة الفحص.</p>
            <p>لما تطلب مراجعة أو تحسين صياغة بالذكاء الاصطناعي، النص بيتبعت لـ Google Gemini بعد ما نشيل منه الاسم والتليفون والإيميل.</p>
          </S>
          {ANALYTICS && <S h="قياس الزيارات"><p>بنستخدم أدوات قياس زي Google Analytics و Meta Pixel عشان نعرف عدد الزيارات ومصدرها، من غير ما نبعتلهم بياناتك الشخصية.</p></S>}
          <S h="مسح حسابك">
            <p>ابعتلنا من الإيميل المسجّل أو على <a href={wa} target="_blank" rel="noopener" className="font-bold text-brand-blue underline underline-offset-4">واتساب</a> وهنمسح حسابك وبياناتك.</p>
          </S>
        </div>
      ) : (
        <div className="mt-8">
          <S h="What we ask for">
            <p>To create an account: your name, e-mail and password. The password is stored encrypted by our account provider (Supabase) and nobody at MEP LAB can see it.</p>
            <p>Before your first use of a service: WhatsApp number, department, university, country, graduation year, and an optional answer about a previous MEP LAB course.</p>
            <p>If you sign in with Google, we receive only your name, e-mail and profile picture.</p>
          </S>
          <S h="What we use it for">
            <p>To give you access to the site's services, to contact you about courses, the monthly project and licences, and to understand who uses the site. Member details are also kept in a private MEP LAB admin sheet.</p>
            <p>We do not sell your data or share it with anyone else.</p>
          </S>
          <S h="Your CV">
            <p>Your CV is stored on your account only if you upload it on your profile, and you can delete it there at any time.</p>
            <p>After each check we keep a result without the CV text, your name or contact details (field, score and skills) to improve the checker.</p>
            <p>When you ask for an AI review or rewording, the text is sent to Google Gemini after your name, phone and e-mail are removed.</p>
          </S>
          {ANALYTICS && <S h="Analytics"><p>We use tools such as Google Analytics and Meta Pixel to count visits and their sources, without sending them your personal details.</p></S>}
          <S h="Deleting your account">
            <p>Message us from your registered e-mail or on <a href={wa} target="_blank" rel="noopener" className="font-bold text-brand-blue underline underline-offset-4">WhatsApp</a> and we will delete your account and data.</p>
          </S>
        </div>
      )}
      <p className="mt-6"><Link href="/" className="font-bold text-brand-blue underline underline-offset-4">{ar ? 'الرئيسية' : 'Home'}</Link></p>
    </div>
  );
}
