export const MOCK_PROPERTIES = [
  {
    id: '1',
    title: '강남구 역삼동 신축 원룸',
    type: '원룸',
    priceType: '월세',
    deposit: 1000,
    monthly: 80,
    address: '서울시 강남구 역삼동',
    size: '23m²',
    floor: '3층/5층',
    maintenanceFee: 10,
    imageUrl: 'https://images.unsplash.com/photo-1660602738577-7277a9354341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdHVkaW8lMjBhcGFydG1lbnQlMjBzZW91bHxlbnwxfHx8fDE3NzQ0OTAyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['신축', '풀옵션', '역세권'],
    predictedNextYear: '+5.2%',
    aiScore: 85
  },
  {
    id: '2',
    title: '서초구 방배동 투룸 빌라',
    type: '투룸',
    priceType: '전세',
    deposit: 25000,
    monthly: 0,
    address: '서울시 서초구 방배동',
    size: '45m²',
    floor: '2층/4층',
    maintenanceFee: 8,
    imageUrl: 'https://images.unsplash.com/photo-1579632151052-92f741fb9b79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwYmVkcm9vbSUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NzQ0NDQ1OTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['리모델링', '주차가능', '조용한동네'],
    predictedNextYear: '+1.8%',
    aiScore: 72
  },
  {
    id: '3',
    title: '마포구 ���남동 감성 오피스텔',
    type: '오피스텔',
    priceType: '월세',
    deposit: 2000,
    monthly: 120,
    address: '서울시 마포구 연남동',
    size: '30m²',
    floor: '8층/15층',
    maintenanceFee: 15,
    imageUrl: 'https://images.unsplash.com/photo-1762810951632-68c9f197cf33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGVtcHR5JTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NzQ0OTAyNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['뷰맛집', '경비원', '역보도3분'],
    predictedNextYear: '+8.4%',
    aiScore: 94
  },
  {
    id: '4',
    title: '송파구 잠실동 소형 아파트',
    type: '아파트',
    priceType: '매매',
    price: 85000,
    address: '서울시 송파구 잠실동',
    size: '59m²',
    floor: '12층/20층',
    maintenanceFee: 20,
    imageUrl: 'https://images.unsplash.com/photo-1559329146-807aff9ff1fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc3NDM4NTM2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['대단지', '공원인접', '호재있음'],
    predictedNextYear: '+12.5%',
    aiScore: 98
  }
];

export const MOCK_AGENTS = [
  { 
    id: '1', 
    name: '다방 공인중개사사무소', 
    distance: '120m', 
    rating: 4.8, 
    reviews: 124, 
    phone: '02-123-4567', 
    tags: ['책임중개', '2030맞춤', '보증금지킴이'],
    isVerified: true,
    isTopAgent: true
  },
  { 
    id: '2', 
    name: '행복 부동산', 
    distance: '340m', 
    rating: 4.5, 
    reviews: 89, 
    phone: '02-234-5678', 
    tags: ['청년전월세', '원룸전문'],
    isVerified: true,
    isTopAgent: false
  },
  { 
    id: '3', 
    name: '드림 공인중개사', 
    distance: '450m', 
    rating: 4.9, 
    reviews: 312, 
    phone: '02-345-6789', 
    tags: ['아파트전문', '친절상담', '차량지원'],
    isVerified: false,
    isTopAgent: true
  },
  { 
    id: '4', 
    name: '스타 부동산', 
    distance: '680m', 
    rating: 4.2, 
    reviews: 45, 
    phone: '02-456-7890', 
    tags: ['단기임대', '오피스텔'],
    isVerified: false,
    isTopAgent: false
  },
];

export const formatPrice = (prop: any) => {
  if (prop.priceType === '매매') {
    return `${prop.price / 10000}억`;
  }
  if (prop.priceType === '전세') {
    return `전세 ${prop.deposit >= 10000 ? (prop.deposit / 10000) + '억' : prop.deposit}`;
  }
  return `월세 ${prop.deposit}/${prop.monthly}`;
};