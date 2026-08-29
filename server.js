const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// قاعدة بيانات مؤقتة للأكواد والمنتجات
const digitalProducts = {
    "pubg-660": [
        { id: 1, code: "PUBG-3829-X892", used: false },
        { id: 2, code: "PUBG-9912-K712", used: false }
    ],
    "book-pdf": {
        downloadUrl: "https://example.com/files/my-ebook.pdf"
    }
};

// مسار استقبال إشعار الدفع الفوري والتسليم الآلي
app.post('/api/checkout-success', (req, res) => {
    const { productId, paymentStatus } = req.body;

    if (paymentStatus !== 'PAID') {
        return res.status(400).json({ success: false, message: "لم يتم الدفع" });
    }

    // تسليم كود شحن ببجي
    if (productId === 'pubg-660') {
        const availableCode = digitalProducts["pubg-660"].find(item => !item.used);
        
        if (!availableCode) {
            return res.status(404).json({ success: false, message: "نفدت الأكواد" });
        }

        availableCode.used = true;
        return res.json({
            success: true,
            type: "code",
            code: availableCode.code,
            message: "تم الدفع بنجاح! هذا هو كود الشحن الخاص بك."
        });
    }

    // تسليم ملف قابل للتنزيل
    if (productId === 'book-pdf') {
        return res.json({
            success: true,
            type: "download",
            downloadUrl: digitalProducts["book-pdf"].downloadUrl,
            message: "تم الدفع بنجاح! اضغط للتحميل."
        });
    }

    res.status(404).json({ success: false, message: "المنتج غير موجود" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
