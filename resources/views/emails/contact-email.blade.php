<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            color: #333;
            line-height: 1.6;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background: #fff;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .header {
            border-bottom: 2px solid #00E5FF;
            padding-bottom: 10px;
            margin-bottom: 20px;
        }
        h2 {
            margin: 0;
            color: #1a1a1a;
        }
        .detail-row {
            margin-bottom: 10px;
        }
        .label {
            font-weight: bold;
            color: #555;
        }
        .message-box {
            background: #f9f9f9;
            padding: 15px;
            border-left: 4px solid #00E5FF;
            margin-top: 15px;
            white-space: pre-wrap;
        }
        .footer {
            margin-top: 30px;
            font-size: 12px;
            color: #888;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Pesan Baru dari Portofolio</h2>
        </div>
        
        <div class="detail-row">
            <span class="label">Nama Pengirim:</span> {{ $contactMessage->name }}
        </div>
        <div class="detail-row">
            <span class="label">Email:</span> <a href="mailto:{{ $contactMessage->email }}">{{ $contactMessage->email }}</a>
        </div>
        <div class="detail-row">
            <span class="label">Subjek:</span> {{ $contactMessage->subject ?: '(Tidak ada subjek)' }}
        </div>
        
        <div class="detail-row" style="margin-top: 15px;">
            <span class="label">Analisis Python (Kategori):</span> {{ ucfirst($contactMessage->category) }}
        </div>

        <div class="detail-row" style="margin-top: 20px;">
            <span class="label">Isi Pesan:</span>
            <div class="message-box">{{ $contactMessage->message }}</div>
        </div>

        <div class="footer">
            Pesan ini dikirim secara otomatis dari formulir kontak website portofolio Anda.
            <br>
            Untuk membalas, Anda bisa langsung me-reply email ini.
        </div>
    </div>
</body>
</html>
