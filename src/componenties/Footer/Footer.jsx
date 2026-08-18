
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer bg-black text-light  position-relative bottom-0 start-0 end-0">
      <div className="container py-5">
        <div className="row gy-4">
          <div className="col-md-4">
            <div className="d-flex align-items-start gap-3">
              <div className="logo-badge">ع</div>
              <div>
                <h5 className="mb-1">عدسة</h5>
                <p className=" text-secondary f-12">مدونة متخصصة في فن التصوير الفوتوغرافي.<br/> نشارككم أسرار المحترفين ونصائح عملية<br /> لتطوير مهاراتكم.</p>
                <div className="socials mt-3 d-flex gap-2">
                  <a href="#" className="btn btn-circle"><i className="bi bi-youtube" /></a>
                  <a href="#" className="btn btn-circle"><i className="bi bi-linkedin" /></a>
                  <a href="#" className="btn btn-circle"><i className="bi bi-github" /></a>
                  <a href="#" className="btn btn-circle"><i className="bi bi-x" /></a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-2 ">
            <h6 className="text-light me-4">استكشف</h6>
            <ul className="d-flex flex-column text-secondary mt-3 f-12">
              <a href='' className='text-decoration-none text-secondary'>الرئيسية</a>
              <a href='' className='text-decoration-none text-secondary'>المدونة</a>
              <a href='' className='text-decoration-none text-secondary'>من نحن</a>
            </ul>
          </div>

          <div className="col-md-2">
            <h6 className="text-light me-4">التصنيفات</h6>
            <ul className="d-flex flex-column text-secondary mt-3 f-12">
              <a href='#' className='text-decoration-none text-secondary'>إضاءة</a>
              <a href='' className='text-decoration-none text-secondary'>بورتريه</a>
              <a href='' className='text-decoration-none text-secondary'>مناظر طبيعية</a>
              <a href='' className='text-decoration-none text-secondary'>تقنيات</a>
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="text-light ">ابقى على اطلاع</h6>
            <p className="text-secondary f-12">اشترك للحصول على أحدث المقالات والتحديثات.</p>
            <div className="mt-3 d-flex flex-column gap-2 ">
              <input className=" f-12 input-news text-secondary " placeholder="أدخل بريدك الإلكتروني" />
              <button className="btn btn-gradient f-12">اشترك</button>
            </div>
          </div>
        </div>

        <hr className="border-top border-secondary my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center f-12 text-secondary">
          <div>© 2026 عدسة. صنع بكل <span className="text-orange f-12">❤</span>  جميع الحقوق محفوظة</div>
          <div className="mt-2 mt-md-0 f-12">
            <a href="#" className="text-secondary ms-3 text-decoration-none">سياسة الخصوصية</a>
            <a href="#" className="text-secondary text-decoration-none">شروط الخدمة</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
