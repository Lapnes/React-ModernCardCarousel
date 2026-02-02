
> A highly interactive, responsive, and flexible 3D Card Carousel component built with React.js and CSS3.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🌟 Features

* **3D Perspective Animation**: Smooth transitions using CSS transforms and perspective.
* **Infinite Loop**: Circular buffer logic ensures the carousel never stops scrolling.
* **Auto-Play**: Automatically cycles through cards (pauses when a popup is open).
* **Interactive Model Popup**: Click a card to view detailed information.
* **Nested Member Details**: Click on team member avatars within the popup to see their specific roles.
* **Flexible Data Loading**: Supports 3 modes:
    1.  **Static Fallback** (Default data)
    2.  **Props** (Pass data from parent)
    3.  **API/JSON** (Fetch from external URL)
* **Responsive Design**: Adapts gracefully to different screen sizes.

---

## 🛠️ Installation

1.  **Clone the repository** (or copy the component files):
    ```bash
    git clone https://github.com/Lapnes/React-ModernCardCarousel

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the project**:
    ```bash
    npm run dev
    ```

---

## 📂 Minimal Project Structure

```text
src/
├── component/
│   ├── CardCarousel.jsx   # Core Logic & UI
│   └── CardCarousel.css   # Styling & Animations
├── App.jsx                # Implementation Examples
└── main.jsx
public/
└── team-data.json         # Mock API Data
```
<br/>

---
# **OR**

## 🛠️ Installation

1.  **Clone the repository** (or copy the component files):
    ```bash
    git clone https://github.com/lapnes/React-ModernCardCarousel

2.  **Copy Component**:
    Copy ```CardCarousel.jsx``` and ```CardCarousel.css``` into your project’s component folder:
    ```bash
    cp CardCarousel.jsx CardCarousel.css {You-ROOT-APPFolder}/src/component/
    ```

3.  ### Use it like a regular component  
    Import and use ```<CardCarousel />``` in your React application.


---

## 📂 Minimal Project Structure

```text
src/
├── component/
│   ├── CardCarousel.jsx   # Core Logic & UI
│   └── CardCarousel.css   # Styling & Animations
├── App.jsx                # Implementation Examples
└── main.jsx
public/
└── team-data.json         # Mock API Data
```

---
<br/>
<br/>
<br/>



# 🚀 Usage

You can use the ```<CardCarousel />``` component in three different ways:

## 1. **Default Mode** (Static Data)
Uses the internal fallback data defined in the component. Great for testing UI.

```JavaScript
import CardCarousel from './component/CardCarousel';

function App() {
  return <CardCarousel />;
}
```

## 2. **API Mode** (Fetch JSON)

Fetches data from a local JSON file (in ```public/``` ) or a remote API endpoint.

```JavaScript
import CardCarousel from './component/CardCarousel';

function App() {
  return <CardCarousel dataUrl="/team-data.json" />;
}
```

## 3. **Props Mode** (Custom Data)

Pass your own array of data directly from the parent component.

```JavaScript
import CardCarousel from './component/CardCarousel';

const myTeam = [
  {
    id: 1,
    name: "John Doe",
    desc: "Leader",
    image: "https://...",
    coverImage: "https://...",
    detail: "Detailed description here...",
    members: []
  }
];

function App() {
  return <CardCarousel data={myTeam} autoPlayInterval={5000} />;
}
```

## 📊 Data Structure (JSON)
If you are using API Mode or Props Mode, your data must follow this structure:

```JSON
[
  {
    "id": 1,
    "name": "Emily Kim",
    "desc": "Web Designer",
    "image": "[https://url-to-portrait-image.jpg](https://url-to-portrait-image.jpg)",
    "coverImage": "[https://url-to-landscape-cover.jpg](https://url-to-landscape-cover.jpg)",
    "detail": "Description about the specific role or department.",
    "members": [
      { 
        "name": "Sarah", 
        "role": "Assistant", 
        "image": "[https://url-to-avatar.jpg](https://url-to-avatar.jpg)" 
      },
      { 
        "name": "David", 
        "role": "Icon Artist", 
        "image": "[https://url-to-avatar.jpg](https://url-to-avatar.jpg)" 
      }
    ]
  }
]
```

| Field      | Type          | Description                                            |
|------------|---------------|--------------------------------------------------------|
| id         | Number/String | Unique identifier for the card.                        |
| name       | String        | Title or Name displayed on the card.                   |
| desc       | String        | Subtitle or Short description.                         |
| image      | String (URL)  | Portrait image for the carousel card.                  |
| coverImage | String (URL)  | Landscape image for the modal header.                  |
| detail     | String        | Full text description shown in the popup.              |
| members    | Array         | List of team members (objects with name, role, image). |


## 🎨 **CSS Customization**
The component uses standard CSS. You can modify CardCarousel.css to change:

- Card Size: Modify .card-item width/height.

- Colors: Change background colors in .model-content.

- Animations: Tweak transition duration in .card-item.



## Preview
![Preview_1](./Preview/Preview_1.png)
![Preview_1](./Preview/Preview_2.png)
![Preview_1](./Preview/Preview_3.png)


### 👤 Author
**Ragil Amirzaky** ( **Tenzly** ) 

Github: [@Lapnes](https://github.com/Lapnes)

### 📝 License
This project is licensed under the MIT License.