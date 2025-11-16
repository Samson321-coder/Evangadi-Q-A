import React from "react";
import { Link } from "react-router-dom";
import classes from "./footer.module.css";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";

function Footer() {
  return (
    <footer className={classes.footer}>
      <div className={classes.container}>
        <div className={`${classes.footerBottomContent} clearfix`}>
          <div className={`${classes.col} ${classes.Logosocial}`}>
            <div className={classes.logoFooter}>
              <Link to="/">
                <img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAR4AAAAoCAMAAAAfQ2XgAAAAaVBMVEX///9HcEz///3/////bwD/////////hQD/////////hAD/////hAD/////////////hQD/////////hQD/////////hQD/////////hQD/////////////hQD/////hQD/////////hQCZZYe1AAAAIXRSTlPwAAIFBAsTFBwlJzI5QE1cXGt7foubpKy7xcrU3d/o8/m5sVVFAAAIQklEQVR42r2a7bayKhSFBcMwUoMkDIn0vf+LPAESSX5Ve5w5xv6xk1Ae11wsoES2aotalAJwON8eupzAtA6Xm9X9fIivnA57ADCpEFhURtRDgoFIaUHrRraqlU1d5uAj2ftiAEDJ1YRkI1iBQSSY8QeXViY62SaD53i+P3SdwXM63+5Wl+MevGp3PF/3OwCySjKyPJDicadO1qMnTSvLRpsn1aptRF2RFGwWRJTXBmnVJFMyhHhMCGZD436jHJ5/D93OYEr78+2f0f12Oozp7M7XfwYPor2kOIVLePqHFAdBCOe80f2LOsVpjrYCgjAXihs8VPZzStq6dA8W8NhbJUnXb1DXBTzT0bO/Ojr/Lsc3Z93/3a1FqqTXLUZreEbRU3E98TiaErBNaa4SxbCNnn5BSuZohKfzdDZpBc/xch/onPbRlfPtEVEeT5c0CyPLYjyYSt1Nva1W0G10StH1W/B0iaTkHU+7Uct4DrPO2p+u5uOdxaNNIHOK043Rg83grEzWMVL+fSpOcrTqrJTUqh/hGfoJUr7LTtAsjfEU5TalcAnPxdCx13aR507miseTuKEyvDF62POFS0Grsiwr9sxDnVw3WJqZ5iM8gpUjVZQ1PgHrKovxoG1K4Tye4KzzcUxnd3jMdREew0dUcEP0oEq6L6imyjPklBWs8W+7AstC5WPkER5GUKysZLJzfEoc4QGbNYvn6J1l8k7kuYezIjxGraAYrUUPyofXKusqR8AChQBmpBKtodNQsuIsl9ZjPJOFkVC9kaB/jsfM21a3mA40eSfC45TIIluIHv+PU12AsagwXdB8reDhqo/w+M4iQW/jRPw1nsP1PjujuwsxHiderEQPky7S2ATGUgsK4HLeIcaaK3iCCjY0RX+JZ/dw1t07K8471yU8qinxUvTkzhltPeEGhKsiX3FWyZPuAzwZkdom/Dz9Qzz7Z3aJ6exOl39TeLque5omW4iewoU7n86/CK44K7fOWscTxNveqMj+DA/cX3ytHCek/aNWnsSjZJit+UL01PZpEwy+Em6T/kM8iPc+d/+OZ71WdmCut/sYj2aEqSFBK06yueixFYvmGfhCaSksnU5LtRkPdOlZlH+EB5rsMlcr+yuX622MJ6lQIZRfXbIiS6eiB6bKNG4pAp8L5rW7gRZcbsYDyto0aCr4R9Fzna+V/ZUzuETR01MECEuetW+JpqIH4d6oySD4Qr60FlkhFvBMWjth6QseLrZptOaKauWYjq2VXdM9uMapmWYgxYUbgTPbW/R4UFrAMJdPPimn4E2FGOAzAmmzHQ/I7VxX56Mlqdqi9g3P0TvrGjvrcLoMzjof4G4KD0AZFW3v1LDiPXpwGe38YCrVhJo6NhYsatVZtqZy+AgPtl/k5AVPv1EZCnhGtfI1yspw52vl28Vkoev9DU9wulX7jBEc4WkDnryefFQlZmvltsjAh3hai6cIeLZu+MTbYYfLcq3s2sE5PKEstpI0X8OD2SSeto7oPGtlU07+L3jizdTHsEOtHDkLRLPZEp6c+sJWN5ygZXPl03gkHdMpubZdJq7m/NlcSm/TKHr2IwZRrexn9D1YwQPyUvq3o2mejqKniHMPa/VY9qtNNaKDa5fREuOsT/FArN/wkI0K+z2X03Kt7Gd0sIQnnJf0g3g1mrlya+kGhmcnkYQyeMhofI0O692P8SBi6HQ1+nw7DAU818v55mf0/cyeqsvX63jSvPR7dVrWGco9nhTZ4AhVEUxRhl5lUSQ8e3WWMF+yDNAXeAi12Yymo7IQbtFrWXj1zjq+1cphRgdLeIIgZvLJpyBPPBC2iR1YBqaFctNA1+nL8GrlnYXBF3gq7qrmHxYVTmFmetX+GGZ0uIYnqBJhiVp2zzUXV6axwmBaeWXHQkGQHJzVFAh8g6dOXIMf8cw76x6ctR0PIpU/K0h0wFPJ3raeHI4fLC9fauUuOOsjPKGpUYV/xeMYzDvrCD7BA7KcS917eTxE2NEK1zxW7lb9lDzpsHaoESoMvsCDMuHClWQ/4ZnZVx7Vymt4YmVMxnhgWuvBKvOvustTMGhUK3+BBxNHV2TgJzx+Rt/N1cq77XiCMq7HePxE0nddgacTT69q3xVpkrBt/w0ewl0HMoM/4Vmvlb/Cg0jdRHgwkZ0rflg5XnSWzMXOMweXtXZN6wKv4GETeCAuReuszFCEB0KwqjCxr9fKEHyGJyQP3Xk8UURJht1BJIQpQhkeSGqBoGsYamUM1qKHvJYq0PaIi9qf3xbRQQ5MU7gm08bjmToHPBxvQ945G899hweiQiYeT5RQurauigzBNMtLytWAkeV+KANGYQa3aq7UaRhZRgra+M1d7nr8fDuMhzXX+1noKTqt+AoPSFHB5BgPoQOKRLWyaYRoZKsGHyWUIBd2fmHLCrSORzViJNPj8P2W5yjGo3SiV5Vo5fBM7isHZx3AV3hC/NQ6ecWTEq6S8BMTHbYXOiUGOoS17hPjrHU8XTJIO3XPLlU4M/p8O8zhcWvNuVp5B77EE1IcVxZPEJf9lBTzPjDO8IuBNTyLYuTnnz9NntiEfeVJPCaw7hYP7Y2m8ITHKutei9cPCG11P5aWNXYHHKiMauVYzOKpsSvD5yVZgdLX27rGDz5O/dSfu2Dl8Mw46x7VylH0eDyVvVmEJ1JeNpLDER/GG6X9cya6bTgr3bXU7Csb2Vp5OnoeV330dLF8j9L+OnV0V9PY5Z4N0hql5jz9HJ8UHx907g+FWjnGczFXB3Mp09UyHojKmqVwZDlc8qbV9jkMnApB35bL3n4sy5lOqXhcbh0eMT00JXmF0ziKhU4Srf4DUEpA/wqUMlAAAAAASUVORK5CYII="
                  alt="Evangadi Logo"
                />
              </Link>
            </div>
            <div className={classes.footerSocialList}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookRoundedIcon />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <YouTubeIcon />
              </a>
            </div>
          </div>
          <div className={`${classes.col} ${classes.listmenu}`}>
            <h5>Useful Links</h5>
            <ul>
              <li>
                <Link to="/legal/terms/">Terms of Service</Link>
              </li>
              <li>
                <Link to="/legal/privacy/">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/acknowledgment">Acknowledgment</Link>
              </li>
            </ul>
          </div>
          <div className={`${classes.col} ${classes.contactlist}`}>
            <h5>Contact Info</h5>
            <ul>
              <li>support@evangadi.com</li>
              <li>+1-202-386-2702</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
