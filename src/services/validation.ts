import { debounce as _debounce } from 'lodash';

type ValidationResult = {
    isValid: boolean;
    error: string;
};

export const validateField = (
    fieldName: string,
    value: string,
    rules: {
        required?: boolean;
        minLength?: number;
        maxLength?: number;
        pattern?: RegExp;
        custom?: (value: string) => boolean;
    }
): ValidationResult => {
    // Check if field is required
    if (rules.required && !value.trim()) {
        return {
            isValid: false,
            error: `${fieldName} is required`
        };
    }

    // Check minimum length
    if (rules.minLength && value.trim().length < rules.minLength) {
        return {
            isValid: false,
            error: `${fieldName} must be at least ${rules.minLength} characters`
        };
    }

    // Check maximum length
    if (rules.maxLength && value.trim().length > rules.maxLength) {
        return {
            isValid: false,
            error: `${fieldName} must not exceed ${rules.maxLength} characters`
        };
    }

    // Check pattern
    if (rules.pattern && !rules.pattern.test(value)) {
        return {
            isValid: false,
            error: `Please enter a valid ${fieldName.toLowerCase()}`
        };
    }

    // Check custom validation
    if (rules.custom && !rules.custom(value)) {
        return {
            isValid: false,
            error: `Invalid ${fieldName.toLowerCase()}`
        };
    }

    return {
        isValid: true,
        error: ''
    };
};

// Common validation rules
export const validationRules = {
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    fullName: {
        required: true,
        minLength: 2,
        pattern: /^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/,
        custom: (value: string) => {
            const trimmed = value.trim();
            return trimmed.length >= 2 && trimmed.length <= 50;
        }
    },
    otp: {
        required: true,
        pattern: /^\d{4}$/,
        custom: (value: string) => value.length === 4 && !isNaN(Number(value))
    }
};

// Export lodash's debounce
export const debounce = _debounce; 