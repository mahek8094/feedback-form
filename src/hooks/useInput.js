import { useState } from "react";

export function useInput(initialValue = "", validateFn = null) {
  const [fieldValue, setFieldValue] = useState(initialValue);
  const [wasBlurred, setWasBlurred] = useState(false);

  const validationMsg = validateFn ? validateFn(fieldValue) : null;
  const showError = wasBlurred && Boolean(validationMsg);

  const handleChange = (event) => {
    setFieldValue(event.target.value);
  };

  const handleBlur = () => {
    setWasBlurred(true);
  };

  const clearField = () => {
    setFieldValue(initialValue);
    setWasBlurred(false);
  };

  const markTouched = () => {
    setWasBlurred(true);
  };

  return {
    value: fieldValue,
    onChange: handleChange,
    onBlur: handleBlur,
    reset: clearField,
    touch: markTouched,
    error: validationMsg,
    hasError: showError,
    isValid: !validationMsg,
  };
}