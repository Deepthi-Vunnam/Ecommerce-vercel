import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./Signup.css"

export const Signup = () => {

    const navigate = useNavigate()

    let [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        mobile: ""
    })

    let [errors, setErrors] = useState({
        nameError: "",
        emailError: "",
        passwordError: "",
        mobileError: ""
    })

    function handleChange(e) {
        let { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    let namePattern = /^[A-Z][a-z]{2,}( [A-Z][a-z]{2,})?$/
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    let passwordPattern = /^[A-Za-z0-9@#$%]{6,}$/
    let mobilePattern = /^[6-9]\d{9}$/

    function handleSubmit(e) {
        e.preventDefault()

        let isValid = true
        let { name, email, password, mobile } = formData

        let newErrors = {
            nameError: "",
            emailError: "",
            passwordError: "",
            mobileError: ""
        }

        if (!namePattern.test(name)) {
            newErrors.nameError = "Enter valid username"
            isValid = false
        }

        if (!emailPattern.test(email)) {
            newErrors.emailError = "Enter valid email"
            isValid = false
        }

        if (!passwordPattern.test(password)) {
            newErrors.passwordError = "Enter valid password"
            isValid = false
        }

        if (!mobilePattern.test(mobile)) {
            newErrors.mobileError = "Enter valid mobile"
            isValid = false
        }

        setErrors(newErrors)

        if (isValid) {
            localStorage.setItem("Email", email)
            localStorage.setItem("Password", password)
            navigate("/login")
        }
    }

    return (
        <div className="signup-page">
            <div className="signup-card">

                <h2 className="form-title">Create Account</h2>

                {/* NAME */}
                <div className="mb-3">
                    <input type="text" name="name" value={formData.name}
                        onChange={handleChange} className="custom-input" placeholder=" " />
                    <label>Username</label>
                    <p className="error-text">{errors.nameError}</p>
                </div>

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

                {/* MOBILE */}
                <div className="mb-3">
                    <input type="text" name="mobile" value={formData.mobile}
                        onChange={handleChange} className="custom-input" placeholder=" " />
                    <label>Mobile</label>
                    <p className="error-text">{errors.mobileError}</p>
                </div>

                <button className="submit-btn" onClick={handleSubmit}>
                    Sign Up
                </button>

                <p className="switch-text">
                    Already have an account?{" "}
                    <span className="switch-link" onClick={() => navigate("/login")}>
                        Login
                    </span>
                </p>

            </div>
        </div>
    )
}