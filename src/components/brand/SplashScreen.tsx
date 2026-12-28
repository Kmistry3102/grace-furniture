import { IntroVideo } from "./IntroVideo";

/** Hides the intro after its first showing in this browser session, before the first paint. */
const ONCE_PER_SESSION = `try{if(sessionStorage.getItem("gf-intro"))document.documentElement.classList.add("no-intro");else sessionStorage.setItem("gf-intro","1")}catch(e){}`;

/** The brand film, shown once per browser session before the site. */
export function SplashScreen() {
  return (
    <>
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: ONCE_PER_SESSION }}
      />
      <IntroVideo />
    </>
  );
}
