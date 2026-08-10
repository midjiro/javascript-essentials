class FormValidator {
  constructor(selector) {
    this.form = document.querySelector(selector);
    this.invalidInputs = [];

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!this.hasErrors) {
        this.form.submit();
      }
    });
  }

  get hasErrors() {
    return this.invalidInputs.length > 0;
  }

  register(field, check) {
    field.addEventListener("change", () => {
      let value = field.value;
      let { pass, message } = check(value);
      let errorElement = field
        .closest(".form__field")
        .querySelector(".form__error");

      if (!pass) {
        field.classList.add("form__control--invalid");
        this.invalidInputs.push(field);
      } else {
        field.classList.remove("form__control--invalid");
        let id = this.invalidInputs.indexOf(field);
        delete this.invalidInputs[id];
      }

      errorElement.textContent = message || "";
    });
  }
}

const fv = new FormValidator(".form");

const [
  usernameField,
  emailField,
  passwordField
] = document.getElementsByClassName("form__control");

function validateUsername(value) {
  if (value.length === 0 || value.length > 15) {
    return {
      pass: false,
      message: "Username must be between 0 and 15 characters long"
    };
  }

  return {
    pass: true,
    message: undefined
  };
}

function validateEmail(value) {
  const pattern = /([a-z0-9\.-]+)@([a-z0-9]+)\.([a-z]{2,4})/gm;
  if (value.length === 0 || !pattern.test(value)) {
    return {
      pass: false,
      message: "Invalid email address."
    };
  }

  return {
    pass: true,
    message: undefined
  };
}

function validatePassword(value) {
  if (value.length < 8 || value.length > 16) {
    return {
      pass: false,
      message: "Password must be between 8 and 16 characters long"
    };
  }

  return {
    pass: true,
    message: undefined
  };
}

fv.register(usernameField, validateUsername);
fv.register(emailField, validateEmail);
fv.register(passwordField, validatePassword);
