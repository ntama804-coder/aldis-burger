const burgers = [
  {
    id: 1,
    name: "Big Brother",
    price: 65000,
    description: "Double beef patty premium dengan keju melimpah dan saus spesial Big Brother yang gurih.",
    category: "Signature",
    tag: "Most Wanted",
    image: "/images/big brother burger.png",
    calories: 850
  },
  {
    id: 2,
    name: "Brother Burger",
    price: 45000,
    description: "Single beef patty juicy dengan sayuran segar dan saus rahasia yang pas untuk porsi pas.",
    category: "Classic",
    tag: "Favorite",
    image: "/images/brother burger.png",
    calories: 550
  },
  {
    id: 3,
    name: "Gallagher",
    price: 75000,
    description: "Triple beef patty mewah dengan ekstra bacon, telur, dan balutan saus truffle yang eksklusif.",
    category: "Premium",
    tag: "The Beast",
    image: "/images/Gallagher burger.png",
    calories: 1100
  }
];

const testimonials = [
  {
    name: "Lionel Messi",
    rating: 5,
    comment: "Burger terenak di Jakarta! Big Brother-nya bikin nagih terus. Dagingnya juicy banget!",
    location: "Menteng, Jakarta"
  },
  {
    name: "Yanti Emir",
    rating: 5,
    comment: "Gallagher beneran premium banget. Worth every rupiah! Pelayanannya juga ramah.",
    location: "Kemang, Jakarta"
  },
  {
    name: "Rocky Gerung",
    rating: 5,
    comment: "Brother Burger juara! Level pedasnya pas, tidak terlalu ekstrem tapi tetap nendang. Recommended!",
    location: "BSD, Tangerang"
  }
];

module.exports = { burgers, testimonials };
