EMAIL_TEMPLATES = [
    {
        "subject": "URGENT: Your account has been suspended",
        "sender": "security@paypa1-support.com",
        "body": """Dear Customer,

We have detected suspicious activity on your PayPal account. Your account has been SUSPENDED immediately for your protection.

You must verify your account within 24 hours or your account will be permanently closed.

Click here to verify: http://192.168.1.1/paypal-verify

Enter your:
- Email address
- Password
- Credit card number (for verification)
- Social Security Number

Act NOW to restore access!

PayPal Security Team""",
        "is_phishing": True,
        "difficulty": "easy",
        "category": "banking"
    },
    {
        "subject": "Your Amazon order has shipped",
        "sender": "shipment-tracking@amazon.com",
        "body": """Hello,

Your order #112-3456789-1234567 has shipped!

Item: Sony WH-1000XM5 Headphones
Estimated delivery: Thursday, February 20

Track your package: https://www.amazon.com/track?order=112-3456789

Thank you for shopping with Amazon.

Best regards,
Amazon Customer Service""",
        "is_phishing": False,
        "difficulty": "easy",
        "category": "corporate"
    },
    {
        "subject": "Action Required: Verify your Microsoft account",
        "sender": "account-security@micros0ft-accounts.com",
        "body": """Microsoft Account Team

Unusual sign-in activity detected on your Microsoft account.

Someone signed in from: Russia (Moscow)
Time: Today at 3:42 AM

If this wasn't you, your account may be compromised. Please verify your identity immediately:

VERIFY NOW → http://bit.ly/ms-verify-account

If you don't verify within 12 hours, we will be forced to lock your account for security purposes.

Microsoft Security
""",
        "is_phishing": True,
        "difficulty": "medium",
        "category": "corporate"
    },
    {
        "subject": "Your Netflix subscription renewal",
        "sender": "billing@netflix.com",
        "body": """Hi there,

Your Netflix subscription will renew on March 1, 2026.

Plan: Standard with ads
Amount: $6.99/month

No action needed - your payment method on file will be charged automatically.

To manage your subscription, visit netflix.com/account

Questions? Visit our Help Center at help.netflix.com

The Netflix Team""",
        "is_phishing": False,
        "difficulty": "easy",
        "category": "social"
    },
    {
        "subject": "CONGRATULATIONS! You've won $1,000,000!",
        "sender": "winner@international-lottery-2026.tk",
        "body": """CONGRATULATIONS DEAR WINNER!!!

You have been SELECTED as the winner of our $1,000,000 International Online Lottery!!!

Your winning ticket number: ILT-2026-4872937

To claim your prize, you must:
1. Send us your full name, address, and phone number
2. Pay the processing fee of $250 via Western Union or Bitcoin
3. Provide your bank account details for wire transfer

Contact our agent Mr. James Williams at: claim.agent@gmail.com

ACT FAST - Claim expires in 48 hours!!!!!

International Lottery Foundation""",
        "is_phishing": True,
        "difficulty": "easy",
        "category": "social"
    },
    {
        "subject": "IT Security: Password expiration notice",
        "sender": "it-helpdesk@company-internal.net",
        "body": """IT Security Notification

Your corporate network password will expire in 3 days.

Please update your password by clicking the link below and entering your current and new password:

https://company-internal.net.password-reset.xyz/update

Requirements for new password:
- Minimum 8 characters
- Include uppercase and special characters
- Cannot reuse last 5 passwords

Failure to update will result in account lockout.

IT Help Desk
""",
        "is_phishing": True,
        "difficulty": "hard",
        "category": "corporate"
    },
    {
        "subject": "Meeting reminder: Q1 Planning - Tomorrow 10 AM",
        "sender": "calendar@company.com",
        "body": """This is a reminder for your upcoming meeting.

Title: Q1 Planning Session
Date: Tomorrow, February 19, 2026
Time: 10:00 AM - 11:30 AM EST
Location: Conference Room B / Zoom

Attendees: Sarah Johnson, Mike Chen, Emily Rodriguez, You

Agenda:
1. Q4 Review (15 min)
2. Q1 Goals (30 min)
3. Budget Discussion (30 min)
4. Action Items (15 min)

Zoom link: https://zoom.us/j/123456789

Best regards,
Calendar System""",
        "is_phishing": False,
        "difficulty": "medium",
        "category": "corporate"
    },
    {
        "subject": "Your package could not be delivered",
        "sender": "delivery@usps-tracking-notice.com",
        "body": """USPS Delivery Notification

We attempted to deliver your package today but were unable to complete delivery.

Tracking: 9400111899223756422706

To reschedule delivery, you must pay a small redelivery fee of $2.99:

http://tinyurl.com/usps-redeliver-fee

Payment must be received within 48 hours or your package will be returned to sender.

USPS Customer Service""",
        "is_phishing": True,
        "difficulty": "medium",
        "category": "delivery"
    }
]
