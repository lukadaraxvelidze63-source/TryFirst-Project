# TryFirst — პროექტის სტრუქტურული გეგმა

## 📁 ფაილების იერარქია

```
tryfirst/
├── index.html          # მთავარი HTML სტრუქტურა
├── css/
│   ├── style.css       # მთავარი სტილები (variables, reset, layout)
│   ├── navbar.css      # ნავიგაცია
│   ├── hero.css        # Hero სექცია
│   ├── services.css    # სერვისების სექცია
│   ├── products.css    # პროდუქტები + ფილტრაცია
│   ├── testimonials.css# შეფასებების სლაიდერი
│   ├── contact.css     # საკონტაქტო ფორმა
│   └── footer.css      # Footer
├── js/
│   ├── cart.js         # კალათის ლოგიკა
│   ├── filter.js       # პროდუქტების ფილტრაცია
│   ├── slider.js       # Testimonials სლაიდერი
│   └── form.js         # საკონტაქტო ფორმის ვალიდაცია
└── assets/
    └── icons/          # SVG იკონები
```

---

## 🔄 მონაცემთა ნაკადი კომპონენტებს შორის

### 1. Cart State (კალათის მდგომარეობა)
```
Products Component
    │
    ├─► [Add to Cart Button] ──► cart.js → cartItems[] array
    │                                         │
    │                                         ▼
    │                               cartCount (badge update)
    │                               cartTotal (sum calculation)
    │                                         │
    └─────────────────────────────────────────▼
                                    Navbar Cart Icon (badge)
```

### 2. Filter State (ფილტრაციის მდგომარეობა)
```
Filter Buttons (category tabs)
    │
    ▼
activeCategory: string → filter.js
    │
    ▼
products[] → .filter(item => item.category === activeCategory)
    │
    ▼
Products Grid (re-render visible items)
```

### 3. Testimonials Slider State
```
slider.js
    │
    ├── currentIndex: number (0–N)
    ├── autoPlay: boolean
    ├── direction: 'next' | 'prev'
    │
    ▼
DOM: transform translateX(currentIndex * -100%)
     Dots: active class toggle
```

### 4. Contact Form State
```
form.js
    │
    ├── formData: { name, email, message }
    ├── errors: { name?, email?, message? }
    ├── isSubmitting: boolean
    │
    ▼
Validation → Show/Hide error messages
    │
    ▼
Submit → Success message display
```

---

## 🎨 ფერების პალიტრა

| Variable              | Hex       | გამოყენება              |
|-----------------------|-----------|------------------------|
| --color-primary       | #0A0E1A   | მუქი ფონი              |
| --color-secondary     | #0D1B2A   | Card ფონი              |
| --color-accent        | #00D4FF   | Cyan — AR theme        |
| --color-accent-2      | #7B2FBE   | Purple — tech feel     |
| --color-text          | #E8EDF5   | მთავარი ტექსტი         |
| --color-text-muted    | #8892A4   | მეორეხარისხოვანი       |
| --color-border        | #1E2D3D   | Borders                |

---

## 📐 Breakpoints

| Name    | Width     |
|---------|-----------|
| Mobile  | < 480px   |
| Tablet  | < 768px   |
| Laptop  | < 1024px  |
| Desktop | ≥ 1024px  |

---

## ⚡ Performance სტრატეგია

- CSS custom properties — zero runtime cost
- Vanilla JS — no framework overhead  
- CSS Grid + Flexbox — hardware-accelerated layouts
- will-change: transform — GPU-accelerated animations
- Lazy image loading (loading="lazy")
- Debounced scroll events
- CSS containment for product cards
