import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./Signup.css"

export const Login = () => {

    const navigate = useNavigate()

    let [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    let [errors, setErrors] = useState({
        emailError: "",
        passwordError: ""
    })

    let [loginError, setLoginError] = useState("")

    function handleChange(e) {
        let { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    let passwordPattern = /^[A-Za-z0-9@#$%]{6,}$/

    function handleSubmit(e) {
        e.preventDefault()

        let isValid = true
        let { email, password } = formData

        let newErrors = {
            emailError: "",
            passwordError: ""
        }

        if (!emailPattern.test(email)) {
            newErrors.emailError = "Enter valid email"
            isValid = false
        }

        if (!passwordPattern.test(password)) {
            newErrors.passwordError = "Enter valid password"
            isValid = false
        }

        setErrors(newErrors)

        if (isValid) {
            let storedEmail = localStorage.getItem("Email")
            let storedPassword = localStorage.getItem("Password")

            if (email === storedEmail && password === storedPassword) {
                navigate("/home")
            } else {
                setLoginError("Invalid Email / Password")
            }
        }
    }

    return (
        <div className="signup-page">
            <div className="signup-card">

                <h2 className="form-title">Login</h2>

                {/* EMAIL */}
                <div className="mb-3">
                    <input type="email" name="email" value={formData.email}
                        onChange={handleChange} className="custom-input" placeholder=" " />
                    <label>Email</label>
                    <p className="error-text">{errors.emailError}</p>
                </div>

                {/* PASSWORD */}
                <div className="mb-3">
                    <input type="password" name="password" value={formData.password}
                        onChange={handleChange} className="custom-input" placeholder=" " />
                    <label>Password</label>
                    <p className="error-text">{errors.passwordError}</p>
                </div>

                <p className="login-error">{loginError}</p>

                <button className="submit-btn" onClick={handleSubmit}>
                    Login
                </button>

                <p className="switch-text">
                    Don’t have an account?{" "}
                    <span className="switch-link" onClick={() => navigate("/signup")}>
                        Register
                    </span>
                </p>

            </div>
        </div>
    )
}