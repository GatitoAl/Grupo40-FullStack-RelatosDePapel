function AuthPageLayout({ children, labelledBy }) {
  return (
    <section className="account-login" aria-labelledby={labelledBy}>
      <div className="account-login__panel">{children}</div>
      <figure className="account-login__visual" aria-hidden="true">
        <img src="/images/lectura.webp" alt="" width="1000" height="545" />
      </figure>
    </section>
  )
}

export default AuthPageLayout
