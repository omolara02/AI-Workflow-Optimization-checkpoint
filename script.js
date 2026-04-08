// Reusable function to create pricing cards
function createPricingCard({ title, price, features }) {
  const card = document.createElement('div');
  card.className = 'pricing';

  const cardTitle = document.createElement('h2');
  cardTitle.className = 'title';
  cardTitle.textContent = title;

  const cardPrice = document.createElement('p');
  cardPrice.className = 'price';
  cardPrice.textContent = price;

  const featureList = document.createElement('ul');
  featureList.className = 'features';
  features.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    featureList.appendChild(li);
  });

  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.textContent = 'Start Trial';
  btn.onclick = () => alert('You selected the ${title}'); // demo action

  card.appendChild(cardTitle);
  card.appendChild(cardPrice);
  card.appendChild(featureList);
  card.appendChild(btn);

  return card;
}

// Example usage
const plans = [
  { title: 'Basic Plan', price: '$9.99 /month', features: ['1 GB Storage', 'Basic Support', 'All Core Features'] },
  { title: 'Pro Plan', price: '$19.99 /month', features: ['10 GB Storage', 'Priority Support', 'All Core Features'] }
];

const container = document.getElementById('pricing-container');
plans.forEach(plan => container.appendChild(createPricingCard(plan)));