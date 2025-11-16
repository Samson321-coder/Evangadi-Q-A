import { useRef, useState, useCallback, useContext } from "react";
import axios from "../../axiosConfig";
import { Link, useNavigate } from "react-router-dom";
import { AppState } from "../../App";
import classes from "./login.module.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import LayOut from "../../Components/LayOut/LayOut";
import { ClipLoader } from "react-spinners";


function Login() {
	const [formErrors, setFormErrors] = useState({});
	const [showPassword, setShowPassword] = useState(false);
	const [rememberMe, setRememberMe] = useState(false);
  // const [processing, setProcessing] = useState(false);
  const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const { setUser } = useContext(AppState);
	const emailDom = useRef();
	const passwordDom = useRef();

	const validateForm = () => {
		const errors = {};
		const emailValue = emailDom.current.value;
		const passwordValue = passwordDom.current.value;
		if (!emailValue) {
			errors.email = "Email is required";
		}
		if (!passwordValue) {
			errors.password = "Password is required";
		}
		setFormErrors(errors);
		return Object.keys(errors).length === 0;
	};

	const handleSubmit = useCallback(
		async (e) => {
			e.preventDefault();
			if (!validateForm()) {
				// alert("Please fill all the fields correctly");
				return;
			}
			const emailValue = emailDom.current.value;
			const passwordValue = passwordDom.current.value;
			try {
        setLoading(true);
				const { data } = await axios.post("/users/login", {
					email: emailValue,
					password: passwordValue,
				});

				localStorage.setItem("token", data.token);

				setUser({ username: data.username, userid: data.userid });
				navigate("/");
			} catch (error) {
				alert(error?.response?.data?.msg || "Login failed");
			}
		},
		[navigate, setUser, rememberMe]
	);

	const togglePasswordVisibility = () => {
		setShowPassword((prev) => !prev);
	};

	const handleRememberMeChange = (e) => {
		setRememberMe(e.target.checked);
	};

	return (
    <LayOut>
      <section className={classes.allSection}>
        <div className={classes.entirePageHolder}>
          <div className={classes.entirePagePad}>
            <div className={classes.signinPageContainer}>
              <div className={classes.signinHeading}>
                <h3 className={classes.signinTitle}>Login to your account</h3>
                <p>
                  Don't have an account?{" "}
                  <Link className={classes.textLinks} to="/register">
                    Create a new account
                  </Link>
                </p>
              </div>
              <form
                name="signinForm"
                className={classes.signinForm}
                onSubmit={handleSubmit}
              >
                <input
                  ref={emailDom}
                  type="email"
                  className={`${classes.formInput} ${
                    formErrors.email ? classes.error : ""
                  }`}
                  name="email"
                  placeholder="Your Email"
                  aria-invalid={formErrors.email ? "true" : "false"}
                />
                {formErrors.email && (
                  <span className={classes.errorMessage}>
                    {formErrors.email}
                  </span>
                )}
                <div className={classes.pwdMask}>
                  <input
                    ref={passwordDom}
                    type={showPassword ? "text" : "password"}
                    className={`${classes.formInput} ${
                      formErrors.password ? classes.error : ""
                    }`}
                    name="password"
                    placeholder="Your Password"
                    aria-invalid={formErrors.password ? "true" : "false"}
                  />
                  <span
                    className={`fa ${
                      showPassword ? "fa-eye" : "fa-eye-slash"
                    } ${classes.fa}`}
                    onClick={togglePasswordVisibility}
                  ></span>
                  {formErrors.password && (
                    <span className={classes.errorMessage}>
                      {formErrors.password}
                    </span>
                  )}
                </div>
                <div className={classes.rememberMeContainer}>
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={handleRememberMeChange}
                  />
                  <label htmlFor="rememberMe">Remember Me</label>
                </div>
                <div className={classes.centered}>
                  <button className={classes.signinBtn} type="submit">
                    {loading.signIn ? (
                      <ClipLoader color="#000" size={15}></ClipLoader>
                    ) : (
                      "Sign In"
                    )}
                  </button>
                </div>
                <div className={classes.forgotPassword}>
                  <Link className={classes.textLinks} to="/forgot-password">
                    Forgot your password?
                  </Link>
                </div>
              </form>
            </div>
            <div className={classes.description}>
              <div className={classes.descriptionTitle}>
                <Link className={classes.About} to="#">
                  About
                </Link>
                <h2>Evangadi Networks!</h2>
              </div>
              <div className={classes.descriptionText}>
                <p>
                  No matter what stage of life you are in, whether you’re just
                  starting elementary school or being promoted to CEO of a
                  Fortune 500 company, you have much to offer to those who are
                  trying to follow in your footsteps.
                </p>
                <p>
                  Whether you are willing to share your knowledge or you are
                  just looking to meet mentors of your own, please start by
                  joining the network here.
                </p>
                <button
                  type="submit"
                  className={classes.signInButton}
                  data-panel=".panel-signin"
                  onClick={handleSubmit}
                >
                  How IT Works
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LayOut>
  );
}

export default Login;
