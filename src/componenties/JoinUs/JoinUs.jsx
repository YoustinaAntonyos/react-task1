import './JoinUs.css'

export default function JoinUs(){
  return (
    <section className="join-section py-5 bg-black">
      <div className="container">
        <div className="subscribe-card mx-auto p-5 text-center rounded-4">
          <div className="icon mb-3"><i className="bi bi-envelope-fill text-white" /></div>
          <h2 className="fw-bold">  اشترك في<span className="text-orange"> نشرتنا الإخبارية</span> </h2>
          <p className=" text-secondary">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني.</p>
          <div className="d-flex gap-3 justify-content-center mt-4">
            <input className="text-secondary input-news w-50 rounded-3" placeholder="أدخل بريدك الإلكتروني " style={{maxWidth:360}} />
            <button className="btn btn-gradient px-4 rounded-3">اشترك الآن</button>

          </div>
          <div className="mt-4 f-12 text-secondary">انضم لـ 10,000+ مصور • إلغاء الاشتراك في أي وقت</div>
        </div>
      </div>
    </section>
  )
}
