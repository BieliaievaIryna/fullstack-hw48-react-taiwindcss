import { Form, Formik } from "formik";
import { object, string } from "yup";
import Input from "./Input";

type InitialState = {
  login: string
  password: string
  email: string
}

const initialState: InitialState = {
  login: '',
  password: '',
  email: '',
}

const validationSchema = object({
  login: string()
    .required('Login is required')
    .min(3, 'Login must be at least 3 characters long')
    .max(15, 'Login must be at most 15 characters long'),
  password: string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters long')
    .max(20, 'Password must be at most 20 characters long'),
  email: string()
    .required('Email is required')
    .email('Invalid email format')
})

const handleSubmit = async (values: InitialState) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Form data submitted:', values);
  } catch (error) {
    console.error("Submission failed", error);
  }
}

const LoginForm = () => {
  return (
    <Formik
      initialValues={initialState}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      validateOnMount={true}>
      {({ isValid, touched, errors }) => (
        <Form autoComplete="none" className="bg-white p-8 rounded-lg shadow-md w-80 flex flex-col gap-4">
          <Input
            id="email"
            type="email"
            label="Email"
            name="email"
            placeholder="Enter your email"
            successMessage="Email is valid"
            touched={touched.email}
            error={errors.email}
            autoComplete="none" />
          <Input
            id="login"
            type="text"
            label="Login"
            name="login"
            placeholder="Enter your login"
            successMessage="Login is valid"
            touched={touched.login}
            error={errors.login}
            autoComplete="none" />
          <Input
            id="password"
            type="password"
            label="Password"
            name="password"
            placeholder="Enter your password"
            successMessage="Password is valid"
            touched={touched.password}
            error={errors.password}
            autoComplete="none" />
          <button type="submit" className="bg-blue-500 text-white font-bold p-3 rounded cursor-pointer transition-colors duration-200 hover:bg-blue-700 disabled:bg-blue-200 disabled:cursor-not-allowed" disabled={!isValid}>Login</button>
        </Form>
      )}
    </Formik>
  );
};

export default LoginForm;