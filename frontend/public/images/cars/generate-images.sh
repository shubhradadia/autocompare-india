#!/bin/bash

# Create SVG images for all 10 cars

# Hyundai i20
cat > i20.svg << 'SVG'
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" fill="#004E89"/>
  <rect y="280" width="600" height="120" fill="#666"/>
  <line x1="0" y1="320" x2="600" y2="320" stroke="#FFD700" stroke-width="3" stroke-dasharray="20,20"/>
  <rect width="600" height="280" fill="#87CEEB"/>
  <circle cx="550" cy="60" r="40" fill="#FFD700"/>
  <path d="M 150 220 L 450 220 L 430 180 L 170 180 Z" fill="#0066CC"/>
  <ellipse cx="300" cy="180" rx="120" ry="50" fill="#0080FF"/>
  <rect x="200" y="160" width="70" height="45" rx="5" fill="#87CEEB" opacity="0.6"/>
  <rect x="330" y="160" width="70" height="45" rx="5" fill="#87CEEB" opacity="0.6"/>
  <circle cx="220" cy="300" r="35" fill="#222"/>
  <circle cx="380" cy="300" r="35" fill="#222"/>
  <circle cx="220" cy="300" r="25" fill="#555"/>
  <circle cx="380" cy="300" r="25" fill="#555"/>
  <circle cx="160" cy="210" r="12" fill="#FFD700"/>
  <circle cx="170" cy="210" r="12" fill="#FFD700"/>
  <text x="300" y="380" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Hyundai i20</text>
</svg>
SVG

# Tata Nexon
cat > nexon.svg << 'SVG'
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" fill="#06A77D"/>
  <rect y="280" width="600" height="120" fill="#666"/>
  <line x1="0" y1="320" x2="600" y2="320" stroke="#FFD700" stroke-width="3" stroke-dasharray="20,20"/>
  <rect width="600" height="280" fill="#87CEEB"/>
  <circle cx="550" cy="60" r="40" fill="#FFD700"/>
  <rect x="140" y="160" width="320" height="140" rx="15" fill="#008866"/>
  <rect x="160" y="140" width="280" height="50" rx="10" fill="#00AA77"/>
  <rect x="200" y="120" width="80" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <rect x="320" y="120" width="80" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <circle cx="210" cy="300" r="40" fill="#222"/>
  <circle cx="390" cy="300" r="40" fill="#222"/>
  <circle cx="210" cy="300" r="28" fill="#555"/>
  <circle cx="390" cy="300" r="28" fill="#555"/>
  <circle cx="150" cy="200" r="14" fill="#FFD700"/>
  <circle cx="162" cy="200" r="14" fill="#FFD700"/>
  <text x="300" y="380" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Tata Nexon</text>
</svg>
SVG

# Mahindra XUV500
cat > xuv500.svg << 'SVG'
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" fill="#F77F00"/>
  <rect y="280" width="600" height="120" fill="#666"/>
  <line x1="0" y1="320" x2="600" y2="320" stroke="#FFD700" stroke-width="3" stroke-dasharray="20,20"/>
  <rect width="600" height="280" fill="#87CEEB"/>
  <circle cx="550" cy="60" r="40" fill="#FFD700"/>
  <rect x="120" y="140" width="360" height="160" rx="15" fill="#FF8800"/>
  <rect x="140" y="120" width="320" height="50" rx="10" fill="#FFAA00"/>
  <rect x="180" y="100" width="70" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <rect x="350" y="100" width="70" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <circle cx="200" cy="300" r="42" fill="#222"/>
  <circle cx="400" cy="300" r="42" fill="#222"/>
  <circle cx="200" cy="300" r="30" fill="#555"/>
  <circle cx="400" cy="300" r="30" fill="#555"/>
  <circle cx="140" cy="190" r="15" fill="#FFD700"/>
  <circle cx="154" cy="190" r="15" fill="#FFD700"/>
  <text x="300" y="380" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Mahindra XUV500</text>
</svg>
SVG

# Honda City
cat > city.svg << 'SVG'
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" fill="#D62828"/>
  <rect y="280" width="600" height="120" fill="#666"/>
  <line x1="0" y1="320" x2="600" y2="320" stroke="#FFD700" stroke-width="3" stroke-dasharray="20,20"/>
  <rect width="600" height="280" fill="#87CEEB"/>
  <circle cx="550" cy="60" r="40" fill="#FFD700"/>
  <rect x="130" y="170" width="340" height="130" rx="20" fill="#CC0000"/>
  <rect x="150" y="150" width="300" height="50" rx="10" fill="#FF3333"/>
  <rect x="190" y="130" width="85" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <rect x="325" y="130" width="85" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <circle cx="215" cy="300" r="36" fill="#222"/>
  <circle cx="385" cy="300" r="36" fill="#222"/>
  <circle cx="215" cy="300" r="26" fill="#555"/>
  <circle cx="385" cy="300" r="26" fill="#555"/>
  <circle cx="155" cy="210" r="13" fill="#FFD700"/>
  <circle cx="168" cy="210" r="13" fill="#FFD700"/>
  <text x="300" y="380" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Honda City</text>
</svg>
SVG

# Kia Seltos
cat > seltos.svg << 'SVG'
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" fill="#FF6B35"/>
  <rect y="280" width="600" height="120" fill="#666"/>
  <line x1="0" y1="320" x2="600" y2="320" stroke="#FFD700" stroke-width="3" stroke-dasharray="20,20"/>
  <rect width="600" height="280" fill="#87CEEB"/>
  <circle cx="550" cy="60" r="40" fill="#FFD700"/>
  <rect x="125" y="155" width="350" height="145" rx="18" fill="#FF5500"/>
  <path d="M 145 155 L 455 155 L 435 115 L 165 115 Z" fill="#FF7733"/>
  <rect x="185" y="100" width="75" height="55" rx="5" fill="#87CEEB" opacity="0.6"/>
  <rect x="340" y="100" width="75" height="55" rx="5" fill="#87CEEB" opacity="0.6"/>
  <circle cx="205" cy="300" r="38" fill="#222"/>
  <circle cx="395" cy="300" r="38" fill="#222"/>
  <circle cx="205" cy="300" r="27" fill="#555"/>
  <circle cx="395" cy="300" r="27" fill="#555"/>
  <circle cx="145" cy="195" r="14" fill="#FFD700"/>
  <circle cx="160" cy="195" r="14" fill="#FFD700"/>
  <text x="300" y="380" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Kia Seltos</text>
</svg>
SVG

# Toyota Fortuner
cat > fortuner.svg << 'SVG'
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" fill="#004E89"/>
  <rect y="280" width="600" height="120" fill="#666"/>
  <line x1="0" y1="320" x2="600" y2="320" stroke="#FFD700" stroke-width="3" stroke-dasharray="20,20"/>
  <rect width="600" height="280" fill="#87CEEB"/>
  <circle cx="550" cy="60" r="40" fill="#FFD700"/>
  <rect x="110" y="130" width="380" height="170" rx="20" fill="#003366"/>
  <rect x="130" y="110" width="340" height="50" rx="10" fill="#004488"/>
  <rect x="170" y="80" width="80" height="60" rx="5" fill="#87CEEB" opacity="0.6"/>
  <rect x="350" y="80" width="80" height="60" rx="5" fill="#87CEEB" opacity="0.6"/>
  <circle cx="190" cy="300" r="45" fill="#222"/>
  <circle cx="410" cy="300" r="45" fill="#222"/>
  <circle cx="190" cy="300" r="32" fill="#555"/>
  <circle cx="410" cy="300" r="32" fill="#555"/>
  <circle cx="130" cy="180" r="16" fill="#FFD700"/>
  <circle cx="145" cy="180" r="16" fill="#FFD700"/>
  <text x="300" y="380" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Toyota Fortuner</text>
</svg>
SVG

# Tata Altroz
cat > altroz.svg << 'SVG'
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" fill="#06A77D"/>
  <rect y="280" width="600" height="120" fill="#666"/>
  <line x1="0" y1="320" x2="600" y2="320" stroke="#FFD700" stroke-width="3" stroke-dasharray="20,20"/>
  <rect width="600" height="280" fill="#87CEEB"/>
  <circle cx="550" cy="60" r="40" fill="#FFD700"/>
  <rect x="160" y="175" width="280" height="110" rx="15" fill="#00AA77"/>
  <path d="M 180 175 L 420 175 L 400 140 L 200 140 Z" fill="#00CC88"/>
  <rect x="210" y="125" width="70" height="45" rx="5" fill="#87CEEB" opacity="0.6"/>
  <rect x="320" y="125" width="70" height="45" rx="5" fill="#87CEEB" opacity="0.6"/>
  <circle cx="225" cy="300" r="33" fill="#222"/>
  <circle cx="375" cy="300" r="33" fill="#222"/>
  <circle cx="225" cy="300" r="24" fill="#555"/>
  <circle cx="375" cy="300" r="24" fill="#555"/>
  <circle cx="170" cy="215" r="12" fill="#FFD700"/>
  <circle cx="182" cy="215" r="12" fill="#FFD700"/>
  <text x="300" y="380" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Tata Altroz</text>
</svg>
SVG

# Hyundai Creta
cat > creta.svg << 'SVG'
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" fill="#F77F00"/>
  <rect y="280" width="600" height="120" fill="#666"/>
  <line x1="0" y1="320" x2="600" y2="320" stroke="#FFD700" stroke-width="3" stroke-dasharray="20,20"/>
  <rect width="600" height="280" fill="#87CEEB"/>
  <circle cx="550" cy="60" r="40" fill="#FFD700"/>
  <rect x="135" y="150" width="330" height="150" rx="18" fill="#FF8800"/>
  <rect x="155" y="130" width="290" height="50" rx="10" fill="#FFAA00"/>
  <rect x="195" y="110" width="75" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <rect x="330" y="110" width="75" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <circle cx="215" cy="300" r="38" fill="#222"/>
  <circle cx="385" cy="300" r="38" fill="#222"/>
  <circle cx="215" cy="300" r="27" fill="#555"/>
  <circle cx="385" cy="300" r="27" fill="#555"/>
  <circle cx="152" cy="200" r="14" fill="#FFD700"/>
  <circle cx="167" cy="200" r="14" fill="#FFD700"/>
  <text x="300" y="380" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Hyundai Creta</text>
</svg>
SVG

# Maruti Wagon R
cat > wagon-r.svg << 'SVG'
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" fill="#D62828"/>
  <rect y="280" width="600" height="120" fill="#666"/>
  <line x1="0" y1="320" x2="600" y2="320" stroke="#FFD700" stroke-width="3" stroke-dasharray="20,20"/>
  <rect width="600" height="280" fill="#87CEEB"/>
  <circle cx="550" cy="60" r="40" fill="#FFD700"/>
  <rect x="155" y="140" width="290" height="150" rx="15" fill="#CC0000"/>
  <rect x="175" y="120" width="250" height="50" rx="10" fill="#FF3333"/>
  <rect x="210" y="100" width="70" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <rect x="320" y="100" width="70" height="50" rx="5" fill="#87CEEB" opacity="0.6"/>
  <circle cx="220" cy="300" r="35" fill="#222"/>
  <circle cx="380" cy="300" r="35" fill="#222"/>
  <circle cx="220" cy="300" r="25" fill="#555"/>
  <circle cx="380" cy="300" r="25" fill="#555"/>
  <circle cx="165" cy="200" r="13" fill="#FFD700"/>
  <circle cx="178" cy="200" r="13" fill="#FFD700"/>
  <text x="300" y="380" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Maruti Wagon R</text>
</svg>
SVG

echo "✅ All car images created!"
