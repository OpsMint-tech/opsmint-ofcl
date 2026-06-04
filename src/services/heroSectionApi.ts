const api = process.env.NEXT_PUBLIC_BASE_URL;

export const fetchInitData = async () => {
    try {
        const res = await fetch(`${api}landing/init`, {
            method: "GET"
        });
        if (!res.ok) throw new Error("Failed to fetch initial data");
        return await res.json();
    } catch (error) {
        console.error("Error fetching init data:", error);
        return null;
    }
};

export const handleCreateOtp = async ({
    email,
    first_name,
    interest,
}: {
    email: string;
    first_name: string;
    interest: string;
}) => {
    try {
        const response = await fetch(`${api}otp/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                first_name,
                interest,
                type: "email"
            }),
        });

        const data = await response.json();

        // If it's a validation error (422)
        if (!response.ok && response.status === 422) {
            return {
                status: "validationException",
                msg: data.msg || "Validation failed",
                data: data
            };
        }

        return data;
    } catch (error) {
        console.error('Error in handleCreateOtp:', error);
        throw error;
    }
};

export const handleLoginOtp = async (data: {
    email: string;
}) => {
    try {
        const res = await fetch(`${api}landing/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: data.email,
            }),
        });
        const responseData = await res.json();

        if (!res.ok) {
            return responseData; 
        }

        return responseData;
    } catch (error) {
        console.error("Error submitting OTP:", error);
        return null;
    }
};


export const verifyOtp = async (
    email: string,
    fullName: string,
    selectedInterest: string,
    otp: number
) => {
    try {
        const res = await fetch(`${api}otp/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: String(email),
                first_name: String(fullName),
                interest: String(selectedInterest),
                otp: Number(otp),
                type: "email"
            }),
        });

        if (!res.ok) throw new Error("OTP Verification Failed");

        return await res.json();
    } catch (error) {
        console.error("Error verifying OTP:", error);
        return null;
    }
};
