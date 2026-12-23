(function () {
  function initDefaultLang() {
    try {
      const USER_LANG_KEY = "varsqlPageUserLang";

      try {
        let loadInterval = setInterval(() => {
          let langElement = document.querySelectorAll(".dropdown__link[lang]");

          if (langElement.length > 0) {
            clearInterval(loadInterval);
            document.querySelectorAll(".dropdown__link[lang]").forEach((el) => {
              el.addEventListener("click", (e) => {
                localStorage.setItem(
                  USER_LANG_KEY,
                  el.getAttribute("lang").split("-")[0],
                );
              });
            });
          }
        }, 1000);
      } catch (e) {
        console.log(e);
      }

      if (
        "127.0.0.1" != location.hostname &&
        "localhost" != location.hostname
      ) {
        const supportLanguage = ["ko", "zh", "ja", "hi"];
        let userLang = localStorage.getItem(USER_LANG_KEY);

        if (!userLang) {
          userLang = "en";
          const userLocale =
            navigator.language ||
            navigator.userLanguage ||
            new Intl.DateTimeFormat().resolvedOptions().locale;
          userLang = userLocale.split("-")[0];
          localStorage.setItem(USER_LANG_KEY, userLang);
        }

        if (userLang != "en") {
          // 다른 언어 주소(/ko, /zh ...)로 직접 들어온 경우는 그대로 둔다.
          // 기본 언어(영어) 주소일 때만 같은 문서의 사용자 언어 주소로 보낸다(검색에서 들어온 문서를 잃지 않게)
          const first = location.pathname.split("/")[1];
          if (
            supportLanguage.includes(userLang) &&
            !supportLanguage.includes(first)
          ) {
            location.replace(
              `/${userLang}${location.pathname}${location.search}${location.hash}`,
            );
          }
        }
      }
    } catch (e) {
      console.log(e);
    }
  }

  window.addEventListener("load", function () {
    initDefaultLang();
  });
})();
