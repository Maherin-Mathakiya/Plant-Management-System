import { db } from "./firebase.js";
import { collection, doc, setDoc } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";


const vegetables = [
    {
    
    "id": "radish",
    "name": "Radish",
    "scientific_name": "Raphanus sativus",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533060/Raddish_zr1pql.png",
    "growth_stages": [
      {
        "stage_name": "Germination",
        "description": "Radish seeds begin to germinate within 4-7 days when planted in moist, well-drained soil with a temperature range of 10-20°C. During this stage, the seeds absorb water and sprout, producing tiny roots and the first pair of leaves.",
        "care_tips": [
          "Plant seeds in well-drained soil with plenty of sunlight.",
          "Ensure the soil is moist but not waterlogged for good germination.",
          "Thin out seedlings to allow space for root growth."
        ]
      },
      {
        "stage_name": "Leaf Growth",
        "description": "Once the seedlings emerge, they start developing true leaves. The plant focuses on building energy through photosynthesis, which is essential for root development. Leaves grow rapidly, and the root begins to thicken underground.",
        "care_tips": [
          "Water regularly to keep the soil moist but not soggy.",
          "Ensure the plants receive at least 6 hours of sunlight daily.",
          "Remove weeds around the plants to prevent competition for nutrients."
        ]
      },
      {
        "stage_name": "Root Expansion & Maturity",
        "description": "The edible root begins to enlarge as the plant redirects its nutrients toward root formation. Radishes mature quickly and can be harvested within 4-6 weeks, depending on the variety. If left too long, they may become woody and lose their crisp texture.",
        "care_tips": [
          "Harvest early to enjoy tender, crisp radishes.",
          "Avoid overwatering to prevent root rot.",
          "Check regularly for signs of root maturity to harvest at the right time."
        ]
      }
    ]
  }
  ,


  {
    "id": "okra",
    "name": "Lady Finger (Okra)",
    "scientific_name": "Abelmoschus esculentus",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533058/LadyFigure_isb7ms.png",
    "growth_stages": [
      {
        "stage_name": "Germination",
        "description": "Okra seeds sprout best in warm temperatures (20-30°C). The seeds absorb moisture, leading to root and shoot emergence.",
        "care_tips": [
          "Plant seeds in well-drained soil and ensure temperatures are consistently warm.",
          "Water deeply to promote healthy root development.",
          "Thin seedlings to prevent overcrowding."
        ]
      },
      {
        "stage_name": "Vegetative Growth",
        "description": "Seedlings develop true leaves, and the plant starts growing taller. Okra plants require full sunlight and regular watering for healthy stem and leaf development.",
        "care_tips": [
          "Water deeply but infrequently to encourage deep root growth.",
          "Apply organic compost to support the growth of stems and leaves.",
          "Mulch around the base to conserve moisture."
        ]
      },
      {
        "stage_name": "Flowering & Fruiting",
        "description": "Yellow flowers appear, followed by the formation of edible green pods. Regular harvesting encourages continuous production. Okra is ready to pick when the pods are tender, typically within 8-10 weeks after planting.",
        "care_tips": [
          "Pick pods regularly to promote continued fruiting.",
          "Ensure good air circulation to avoid fungal infections.",
          "Protect plants from pests that can damage the flowers and fruits."
        ]
      }
    ]
  },
  {
    "id": "eggplant",
    "name": "Brinjal (Eggplant)",
    "scientific_name": "Solanum melongena",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533075/Brianjal_strv3s.png",
    "growth_stages": [
      {
        "stage_name": "Germination",
        "description": "Eggplant seeds require warm soil to germinate properly. The seedlings emerge with cotyledon leaves that support early growth.",
        "care_tips": [
          "Provide warm soil temperatures for optimal seed sprouting.",
          "Ensure the soil is consistently moist during the early germination phase.",
          "Use a grow light if growing indoors to provide sufficient light."
        ]
      },
      {
        "stage_name": "Vegetative Growth",
        "description": "True leaves develop, and the plant starts forming a strong stem. The plant needs full sunlight and adequate watering to encourage leaf and branch development.",
        "care_tips": [
          "Fertilize regularly with balanced fertilizers.",
          "Prune any dead or diseased leaves to promote healthy growth.",
          "Water deeply to avoid root damage."
        ]
      },
      {
        "stage_name": "Flowering & Fruiting",
        "description": "Purple flowers appear, leading to fruit formation. Eggplants grow and mature in 10-14 weeks, reaching their optimal size and color for harvest.",
        "care_tips": [
          "Use stakes or cages to support the heavy fruit.",
          "Harvest the eggplants when they reach full size and before they turn overripe.",
          "Keep the plants free of pests to prevent fruit damage."
        ]
      }
    ]
  },
  {
    "id": "spinach",
    "name": "Spinach",
    "scientific_name": "Spinacia oleracea",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533079/Spinach_vugnme.png",
    "growth_stages": [
      {
        "stage_name": "Germination",
        "description": "Spinach seeds sprout in cool, moist soil. They develop tiny root systems that anchor them into the ground.",
        "care_tips": [
          "Plant seeds in well-drained, cool soil for optimal germination.",
          "Keep the soil moist but not soggy to avoid root rot.",
          "Thin seedlings to allow enough space for growth."
        ]
      },
      {
        "stage_name": "Leaf Development",
        "description": "Young leaves begin to appear, and the plant starts photosynthesis to support its growth.",
        "care_tips": [
          "Ensure the plant receives at least 4-6 hours of sunlight per day.",
          "Mulch to retain soil moisture and prevent weeds.",
          "Water frequently but gently to keep the soil moist."
        ]
      },
      {
        "stage_name": "Maturity & Harvest",
        "description": "Spinach leaves mature rapidly and can be harvested once they reach an appropriate size. The plant may bolt and produce flowers if exposed to high temperatures.",
        "care_tips": [
          "Harvest leaves regularly to promote fresh growth.",
          "If growing in hot weather, consider using shade cloth to prevent bolting.",
          "Water consistently to keep the leaves tender."
        ]
      }
    ]
  },
  {
    "id": "chilli",
    "name": "Chilli",
    "scientific_name": "Capsicum annuum",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533059/Capsicum_d0nxa9.png",
    "growth_stages": [
      {
        "stage_name": "Germination",
        "description": "Chilli seeds sprout best in warm, moist soil. The seedlings begin by developing roots and small cotyledon leaves.",
        "care_tips": [
          "Plant seeds in warm, well-drained soil.",
          "Provide light moisture and high temperatures to promote germination.",
          "Use a grow light for indoor planting."
        ]
      },
      {
        "stage_name": "Vegetative Growth",
        "description": "True leaves appear, and the plant grows taller with stronger stems. It requires full sunlight and moderate watering.",
        "care_tips": [
          "Water deeply but infrequently to encourage deeper root systems.",
          "Fertilize with balanced nutrients to support growth.",
          "Stake plants to provide support as they grow taller."
        ]
      },
      {
        "stage_name": "Flowering & Fruiting",
        "description": "Small white flowers bloom, followed by fruit development. Chillies mature in 10-14 weeks, changing color from green to red as they ripen.",
        "care_tips": [
          "Prune excess branches to encourage fruiting.",
          "Pick ripe chillies regularly to encourage more growth.",
          "Protect plants from extreme heat or drought to avoid fruit drop."
        ]
      }
    ]
  },
  {
    "id": "cucumber",
    "name": "Cucumber",
    "scientific_name": "Cucumis sativus",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533082/Cucumber_bloq1f.png",
    "growth_stages": [
      {
        "stage_name": "Germination",
        "description": "Cucumber seeds sprout best in warm soil, with an optimal temperature of 20-30°C. Once the seeds germinate, small roots and cotyledon leaves begin to form, providing the first signs of growth. The young plants need regular watering and full sun exposure to thrive during the early germination phase.",
        "care_tips": [
          "Plant cucumber seeds in rich, well-draining soil.",
          "Water regularly to keep the soil moist but not waterlogged.",
          "Provide a warm, sunny environment for better germination."
        ]
      },
      {
        "stage_name": "Vegetative Growth",
        "description": "As the cucumber plant grows, it develops vines and true leaves. During this stage, the plant needs support, either through a trellis or a nearby structure, as it grows upward. The plant needs plenty of sunlight, proper watering, and well-fertilized soil to thrive. During this stage, regular feeding helps build a strong root system and a robust structure for fruit production.",
        "care_tips": [
          "Install a trellis to help support the growing vines.",
          "Ensure the plant receives full sunlight (6-8 hours a day).",
          "Mulch the soil to retain moisture and protect the roots."
        ]
      },
      {
        "stage_name": "Flowering & Fruiting",
        "description": "The cucumber plant produces small yellow flowers that attract pollinators such as bees. Once pollinated, the flowers develop into small cucumbers, which grow rapidly. The fruits must be harvested when they are still tender and green, typically within 6-8 weeks after planting. The plant can continue to produce fruit as long as it is properly cared for and harvested regularly.",
        "care_tips": [
          "Pick cucumbers regularly to encourage further fruiting.",
          "Water deeply but infrequently to support fruit development.",
          "Avoid letting the cucumbers grow too large, as this can lead to bitterness."
        ]
      }
    ]
  },
  {
    "id": "onion",
    "name": "Onion",
    "scientific_name": "Allium cepa",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533082/Onion_syticp.png",
    "growth_stages": [
      {
        "stage_name": "Germination",
        "description": "Onion seeds begin to sprout in soil that is well-drained and moist. This stage typically takes 7-12 days. Onions are slow to grow initially, but once they sprout, they develop small root systems and cotyledon leaves. The key to successful germination is to maintain moist soil while ensuring the temperature remains within the ideal range of 15-20°C.",
        "care_tips": [
          "Plant onion seeds in nutrient-rich, loose soil.",
          "Ensure the soil is moist but not soggy during the germination phase.",
          "Use a grow light if starting seeds indoors to provide adequate light."
        ]
      },
      {
        "stage_name": "Leaf & Bulb Formation",
        "description": "As the onion plant grows, its leaves begin to develop, and the roots spread deeper into the soil. This is when the bulb starts to form underground. The plant requires full sunlight and ample space for healthy leaf and bulb development. Onion plants thrive in fertile, well-drained soil with consistent moisture.",
        "care_tips": [
          "Water regularly to keep the soil moist but avoid waterlogging.",
          "Apply balanced fertilizers to support leaf growth and bulb formation.",
          "Thin out seedlings to prevent overcrowding and ensure enough space for bulbs to grow."
        ]
      },
      {
        "stage_name": "Maturity & Harvest",
        "description": "Onion plants typically mature when the leaves begin to yellow and fall over. This is the sign that the bulbs are ready for harvest. Onions require a full growing season of 3-4 months, depending on the variety. The bulbs should be harvested carefully, stored in a dry place, and allowed to cure for a few days before storing for long-term use.",
        "care_tips": [
          "Harvest onions when the tops have fallen over and the bulbs feel firm.",
          "Cure harvested onions in a dry, cool area for a few days before storing.",
          "Avoid watering the onions shortly before harvesting to prevent rot."
        ]
      }
    ]
  },
  {
    "id": "carrot",
    "name": "Carrot",
    "scientific_name": "Daucus carota",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533079/Carrot_ihkdwm.png",
    "growth_stages": [
      {
        "stage_name": "Germination",
        "description": "Carrot seeds typically take 10-14 days to germinate. They grow slowly and need consistent moisture to sprout. The first sign of growth is the appearance of small green leaves that are delicate and require protection from heavy rain or wind. Soil temperature and moisture are critical factors for successful germination.",
        "care_tips": [
          "Plant carrot seeds in loose, well-drained soil to allow the roots to grow freely.",
          "Thin the seedlings to ensure they have enough space to grow.",
          "Water gently to keep the soil moist but not waterlogged."
        ]
      },
      {
        "stage_name": "Leaf Development & Root Growth",
        "description": "Once the leaves start to form, the plant begins to focus on root development. During this stage, the carrot grows its characteristic long taproot. Carrots need deep, loose soil to allow the roots to grow straight. Proper soil drainage is essential to avoid malformed or stunted roots.",
        "care_tips": [
          "Water the carrots consistently to maintain moist soil.",
          "Thin out crowded seedlings to avoid competition for space and nutrients.",
          "Mulch around the plants to retain moisture and prevent weeds."
        ]
      },
      {
        "stage_name": "Root Maturation & Harvest",
        "description": "As the roots mature, the carrots begin to develop their characteristic orange color and size. Typically, carrots are ready for harvest within 8-12 weeks, depending on the variety. The roots should be harvested when they are firm and well-formed. Carrots can be pulled out of the soil when the tops are visible above the ground.",
        "care_tips": [
          "Harvest carrots when they are fully mature, indicated by the size of the root and its color.",
          "Gently loosen the soil around the root before pulling to avoid damaging it.",
          "Store harvested carrots in a cool, dry place to extend shelf life."
        ]
      }
    ]
  },
  {
    "id": "tomato",
    "name": "Tomato",
    "scientific_name": "Solanum lycopersicum",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533080/Tomato_mzdwle.png",
    "growth_stages": [
      {
        "stage_name": "Germination",
        "description": "Tomato seeds typically take 5-10 days to germinate in warm, well-drained soil. After germination, the young seedlings develop their cotyledon leaves, followed by true leaves. This stage requires consistent warmth and moisture to support strong early growth.",
        "care_tips": [
          "Provide warm soil for the seeds to germinate quickly.",
          "Water gently to avoid disturbing the seedlings.",
          "Use a grow light for indoor planting to ensure adequate light levels."
        ]
      },
      {
        "stage_name": "Vegetative Growth",
        "description": "Once the seedlings have developed true leaves, the plant begins growing taller and developing more branches. Tomato plants need full sun (6-8 hours a day) and regular watering during this phase. Proper staking or caging helps support the growing plant and prevent it from sprawling on the ground.",
        "care_tips": [
          "Water consistently to keep the soil moist, but avoid overwatering.",
          "Apply a balanced fertilizer to support strong vegetative growth.",
          "Prune excess branches to encourage better airflow and prevent disease."
        ]
      },
      {
        "stage_name": "Flowering & Fruiting",
        "description": "Tomato plants begin to flower, and pollination occurs either naturally by bees or manually by the gardener. The flowers develop into small green fruits, which gradually ripen over time. The fruits change color, usually from green to red, when they are ready to harvest.",
        "care_tips": [
          "Encourage pollination by attracting pollinators or manually transferring pollen.",
          "Water regularly to ensure proper fruit development.",
          "Harvest tomatoes when they are fully ripened, but not overripe, to avoid splitting."
        ]
      }
    ]
  },
  {
    "id": "potato",
    "name": "Potato",
    "scientific_name": "Solanum tuberosum",
    "image": "https://res.cloudinary.com/dk2eo22nw/image/upload/v1743533060/Potato_p9ywfo.png",
    "growth_stages": [
      {
        "stage_name": "Sprouting",
        "description": "Potato plants begin to sprout when seed potatoes are planted in well-drained soil. The sprouts grow upward, and roots develop underground. This early phase requires adequate moisture and cool temperatures to promote healthy sprouting.",
        "care_tips": [
          "Plant seed potatoes with 'eyes' facing up in loose, well-drained soil.",
          "Water the soil regularly to keep it moist but not soggy.",
          "Avoid overfertilizing, as potatoes do best in slightly acidic soil."
        ]
      },
      {
        "stage_name": "Vegetative Growth",
        "description": "During the vegetative growth phase, the potato plant develops more foliage and roots. The plant's stems and leaves grow rapidly, while the tubers continue to form underground. Regular watering is essential during this phase to ensure healthy tuber growth.",
        "care_tips": [
          "Ensure that the plant receives full sunlight for at least 6 hours a day.",
          "Water deeply, but avoid waterlogging to prevent tuber rot.",
          "Hill up soil around the base of the plant to encourage tuber growth."
        ]
      },
      {
        "stage_name": "Tuber Formation & Harvest",
        "description": "Once the plant flowers and the tubers have formed underground, it's time to harvest. Typically, potatoes are ready for harvest when the leaves begin to yellow and die off. The tubers will be fully mature and ready to be dug up and stored in a cool, dry place.",
        "care_tips": [
          "Harvest potatoes when the foliage starts turning yellow and wilting.",
          "Store harvested potatoes in a cool, dark, and dry place to prevent sprouting.",
          "Use mulch or covers to protect potatoes from frost."
        ]
      }
    ]
 }

    
        
    
];

async function addVegetablesToFirestore() {
  for (let vegetable of vegetables) {
      try {
          await setDoc(doc(collection(db, "vegetables"), vegetable.id), vegetable);
          console.log(`Added ${vegetable.name}`);
      } catch (error) {
          console.error(`Error adding ${vegetable.name}:`, error);
      }
  }
}

addVegetablesToFirestore();



