type SuccessMessageProps = {
  message: string,
  touched?: boolean,
  error?: string
}

const SuccessMessage = ({ message, touched, error }: SuccessMessageProps) => {
  if (!touched || error) return null;

  return (
    <div className="text-green-600 text-sm mt-1">{message}</div>
  )
}

export default SuccessMessage;