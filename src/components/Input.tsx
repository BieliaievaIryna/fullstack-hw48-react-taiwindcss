import { ErrorMessage, Field } from "formik"
import SuccessMessage from "./SuccessMessage"

type FormFieldProps = {
  id: string
  label: string
  name: string
  type?: string
  autoComplete?: string
  touched?: boolean
  error?: string
  placeholder: string
  successMessage: string
  className?: string
}

const Input = ({ id, label, name, type = 'text', autoComplete, touched, error, placeholder, successMessage }: FormFieldProps) => {
  const errorId = `${name}-error`;

  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="font-bold mb-1">{label}</label>
      <Field
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="p-2 text-base border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined} />
      <ErrorMessage name={name}>
        {(msg: string) => (
          <div id={errorId} className="text-red-600 text-sm mt-1" role="alert">
            {msg}
          </div>
        )}
      </ErrorMessage>
      <SuccessMessage
        message={successMessage}
        touched={touched}
        error={error} />
    </div>
  );
};

export default Input;