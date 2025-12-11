"use client";

import Script from "next/script";

export function MessengerWidget() {
  return (
    <>
      <div id="fb-root" />
      <div
        id="fb-customer-chat"
        className="fb-customerchat"
        data-page_id="YOUR_FACEBOOK_PAGE_ID"
        data-attribution="biz_inbox"
        data-theme_color="#4ca7ff"
      />
      <Script id="fb-messenger">
        {`
          window.fbAsyncInit = function () {
            FB.init({
              xfbml: true,
              version: 'v18.0'
            });
          };

          (function (d, s, id) {
            var js, fjs = d.getElementsByTagName(s)[0];
            if (d.getElementById(id)) {return;}
            js = d.createElement(s); js.id = id;
            js.src = "https://connect.facebook.net/en_US/sdk/xfbml.customerchat.js";
            fjs.parentNode.insertBefore(js, fjs);
          }(document, 'script', 'facebook-jssdk'));
        `}
      </Script>
    </>
  );
}
