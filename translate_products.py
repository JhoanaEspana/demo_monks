#!/usr/bin/env python
# -*- coding: utf-8 -*-
import json

# Datos traducidos al español
products_detail = {
  "1": {
    "id": 1,
    "title": "Auriculares Inalámbricos Premium",
    "price": 299,
    "image": "https://images.unsplash.com/photo-1759459981078-35c1befc695b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjUzMDE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "images": [
      "https://images.unsplash.com/photo-1759459981078-35c1befc695b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjUzMDE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1619041080058-ee685d727c65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGV0YWlsfGVufDF8fHx8MTc2NTMwMjI0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1759459981078-35c1befc695b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjUzMDE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1759459981078-35c1befc695b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjUzMDE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    "category": "Tecnología",
    "rating": 5,
    "reviews": 234,
    "description": "Experimenta calidad premium con nuestros Auriculares Inalámbricos Premium. Elaborados con atención al detalle y diseñados para quienes aprecian la excelencia. Perfectos para uso diario u ocasiones especiales, estos auriculares combinan estilo, comodidad y durabilidad. Fabricados con materiales de alta calidad que garantizan un rendimiento duradero.",
    "specifications": {
      "material": "Calidad Premium",
      "weight": "350g",
      "dimensions": "Estándar",
      "care": "Seguir instrucciones de la etiqueta",
      "origin": "Importado",
      "battery": "30 horas",
      "connectivity": "Bluetooth 5.0"
    },
    "shipping": {
      "freeShippingThreshold": 100,
      "standardDelivery": "3-5 días hábiles",
      "expressDelivery": "1-2 días hábiles",
      "returnPolicy": "Política de devolución de 30 días. Los artículos deben estar sin usar y en su embalaje original."
    },
    "inStock": True,
    "stock": 45,
    "sizes": ["Talla Única"],
    "colors": ["Negro", "Blanco", "Gris"]
  },
  "2": {
    "id": 2,
    "title": "Camisa de Algodón de Diseñador",
    "price": 89,
    "image": "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY1MjUzNzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "images": [
      "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY1MjUzNzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1619041080058-ee685d727c65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGV0YWlsfGVufDF8fHx8MTc2NTMwMjI0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY1MjUzNzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY1MjUzNzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    "category": "Moda",
    "rating": 4,
    "reviews": 189,
    "description": "Perfecta para uso diario u ocasiones especiales, esta Camisa de Algodón de Diseñador combina estilo, comodidad y durabilidad. Fabricada con materiales de alta calidad que garantizan un rendimiento duradero.",
    "specifications": {
      "material": "100% Algodón Premium",
      "weight": "250g",
      "dimensions": "Tallas Estándar",
      "care": "Lavar a máquina en frío, secar en secadora a baja temperatura",
      "origin": "Importado"
    },
    "shipping": {
      "freeShippingThreshold": 100,
      "standardDelivery": "3-5 días hábiles",
      "expressDelivery": "1-2 días hábiles",
      "returnPolicy": "Política de devolución de 30 días. Los artículos deben estar sin usar y en su embalaje original."
    },
    "inStock": True,
    "stock": 32,
    "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
    "colors": ["Negro", "Blanco", "Azul Marino", "Gris"]
  },
  "3": {
    "id": 3,
    "title": "Reloj Inteligente Pro",
    "price": 399,
    "image": "https://images.unsplash.com/photo-1491933382434-500287f9b54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZ2FkZ2V0fGVufDF8fHx8MTc2NTI1NDAwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "images": [
      "https://images.unsplash.com/photo-1491933382434-500287f9b54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZ2FkZ2V0fGVufDF8fHx8MTc2NTI1NDAwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1619041080058-ee685d727c65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGV0YWlsfGVufDF8fHx8MTc2NTMwMjI0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1491933382434-500287f9b54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZ2FkZ2V0fGVufDF8fHx8MTc2NTI1NDAwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1491933382434-500287f9b54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZ2FkZ2V0fGVufDF8fHx8MTc2NTI1NDAwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    "category": "Tecnología",
    "rating": 5,
    "reviews": 312,
    "description": "El Reloj Inteligente Pro es el compañero perfecto para tu estilo de vida activo, con seguimiento avanzado de salud y conectividad. Fabricado con materiales de alta calidad que garantizan un rendimiento duradero.",
    "specifications": {
      "material": "Calidad Premium",
      "weight": "45g",
      "dimensions": "Caja de 42mm",
      "care": "Resistente al agua hasta 50m",
      "origin": "Importado",
      "battery": "7 días",
      "connectivity": "Bluetooth 5.2, GPS, NFC"
    },
    "shipping": {
      "freeShippingThreshold": 100,
      "standardDelivery": "3-5 días hábiles",
      "expressDelivery": "1-2 días hábiles",
      "returnPolicy": "Política de devolución de 30 días. Los artículos deben estar sin usar y en su embalaje original."
    },
    "inStock": True,
    "stock": 28,
    "sizes": ["Talla Única"],
    "colors": ["Negro", "Plateado", "Oro Rosa"]
  },
  "4": {
    "id": 4,
    "title": "Set de Jarrones Minimalistas",
    "price": 129,
    "image": "https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzY1Mjc0NzI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "images": [
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzY1Mjc0NzI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1619041080058-ee685d727c65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGV0YWlsfGVufDF8fHx8MTc2NTMwMjI0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzY1Mjc0NzI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzY1Mjc0NzI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    "category": "Hogar",
    "rating": 4,
    "reviews": 156,
    "description": "Eleva tu decoración del hogar con este elegante Set de Jarrones Minimalistas, diseñado para complementar cualquier estilo interior. Fabricado con materiales de alta calidad que garantizan un rendimiento duradero.",
    "specifications": {
      "material": "Cerámica",
      "weight": "800g",
      "dimensions": "Set de 3 (varios tamaños)",
      "care": "Lavar solo a mano",
      "origin": "Importado"
    },
    "shipping": {
      "freeShippingThreshold": 100,
      "standardDelivery": "3-5 días hábiles",
      "expressDelivery": "1-2 días hábiles",
      "returnPolicy": "Política de devolución de 30 días. Los artículos deben estar sin usar y en su embalaje original."
    },
    "inStock": True,
    "stock": 15,
    "sizes": ["Talla Única"],
    "colors": ["Blanco", "Negro", "Beige"]
  },
  "5": {
    "id": 5,
    "title": "Reloj Cronógrafo de Lujo",
    "price": 549,
    "image": "https://images.unsplash.com/photo-1762513461072-5008c7f6511d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2Nlc3NvcmllcyUyMHdhdGNofGVufDF8fHx8MTc2NTMwMTg2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "images": [
      "https://images.unsplash.com/photo-1762513461072-5008c7f6511d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2Nlc3NvcmllcyUyMHdhdGNofGVufDF8fHx8MTc2NTMwMTg2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1619041080058-ee685d727c65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGV0YWlsfGVufDF8fHx8MTc2NTMwMjI0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1762513461072-5008c7f6511d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2Nlc3NvcmllcyUyMHdhdGNofGVufDF8fHx8MTc2NTMwMTg2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1762513461072-5008c7f6511d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2Nlc3NvcmllcyUyMHdhdGNofGVufDF8fHx8MTc2NTMwMTg2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    "category": "Accesorios",
    "rating": 5,
    "reviews": 278,
    "description": "Una pieza atemporal de artesanía, el Reloj Cronógrafo de Lujo combina ingeniería de precisión con diseño elegante. Fabricado con materiales de alta calidad que garantizan un rendimiento duradero.",
    "specifications": {
      "material": "Acero Inoxidable, Cristal de Zafiro",
      "weight": "120g",
      "dimensions": "Caja de 42mm",
      "care": "Resistente al agua hasta 100m",
      "origin": "Fabricado en Suiza",
      "movement": "Automático"
    },
    "shipping": {
      "freeShippingThreshold": 100,
      "standardDelivery": "3-5 días hábiles",
      "expressDelivery": "1-2 días hábiles",
      "returnPolicy": "Política de devolución de 30 días. Los artículos deben estar sin usar y en su embalaje original."
    },
    "inStock": True,
    "stock": 12,
    "sizes": ["Talla Única"],
    "colors": ["Plateado", "Dorado", "Oro Rosa"]
  },
  "6": {
    "id": 6,
    "title": "Zapatillas Premium",
    "price": 179,
    "image": "https://images.unsplash.com/photo-1656944227480-98180d2a5155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc2NTI0NTc1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "images": [
      "https://images.unsplash.com/photo-1656944227480-98180d2a5155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc2NTI0NTc1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1619041080058-ee685d727c65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGV0YWlsfGVufDF8fHx8MTc2NTMwMjI0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1656944227480-98180d2a5155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc2NTI0NTc1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1656944227480-98180d2a5155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc2NTI0NTc1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    ],
    "category": "Moda",
    "rating": 5,
    "reviews": 421,
    "description": "Mejora tu estilo con estas Zapatillas Premium, que ofrecen comodidad superior y diseño contemporáneo. Fabricadas con materiales de alta calidad que garantizan un rendimiento duradero.",
    "specifications": {
      "material": "Cuero Premium y Malla",
      "weight": "320g por zapato",
      "dimensions": "Tallas Estándar",
      "care": "Limpiar con paño húmedo",
      "origin": "Importado"
    },
    "shipping": {
      "freeShippingThreshold": 100,
      "standardDelivery": "3-5 días hábiles",
      "expressDelivery": "1-2 días hábiles",
      "returnPolicy": "Política de devolución de 30 días. Los artículos deben estar sin usar y en su embalaje original."
    },
    "inStock": True,
    "stock": 38,
    "sizes": ["7", "8", "9", "10", "11", "12"],
    "colors": ["Negro", "Blanco", "Gris", "Azul Marino"]
  }
}

# Escribir el archivo
with open('src/data/products-detail.json', 'w', encoding='utf-8') as f:
    json.dump(products_detail, f, ensure_ascii=False, indent=2)

print('✓ Archivo products-detail.json traducido al español')
