import { db } from "./firebase.js";
import { collection, doc, setDoc } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";


const fruits = [
    
        {
            "id": "apple",
            "name": "Apple",
            "scientific_name": "Malus domestica",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743447539/apple_ysuawr.png",
            "growth_stages": [
              {
                "stage_name": "Seedling Stage",
                "description": "At this stage, an apple seed germinates and begins developing into a tiny seedling with its first leaves. The roots start growing underground, helping the plant absorb water and nutrients. This is a critical stage where the young plant is highly vulnerable to environmental changes, requiring careful attention to soil conditions, moisture, and temperature.",
                "care_tips": [
                  "Keep the soil moist but not waterlogged to support healthy root development.",
                  "Ensure 6-8 hours of direct sunlight daily for proper photosynthesis.",
                  "Protect the young plant from pests and diseases by using organic repellents."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The seedling starts growing into a small tree, developing stronger roots, stems, and a canopy of leaves. During this phase, the apple tree strengthens its structure to support future fruit-bearing.",
                "care_tips": [
                  "Apply organic compost or balanced fertilizers to improve soil quality and encourage healthy growth.",
                  "Water deeply but infrequently to promote deep root development.",
                  "Prune weak or dead branches to shape the tree and improve air circulation."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "Once the tree matures, it produces delicate white or pink blossoms. These flowers eventually develop into apples through pollination, which can be facilitated by bees, wind, or manual intervention.",
                "care_tips": [
                  "Encourage pollinators like bees or manually transfer pollen between flowers.",
                  "Water regularly, as lack of water can cause flowers to drop before turning into fruit.",
                  "Protect flowers from pests using mild, organic insecticides."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "After successful pollination, the petals fall off, and tiny green apples begin forming. Over time, the fruits grow larger, developing their color, texture, and nutritional properties.",
                "care_tips": [
                  "Apply potassium-rich fertilizers to support fruit growth.",
                  "Ensure ample sunlight exposure for proper sugar accumulation and color development.",
                  "Use protective fruit bags or nets to prevent birds and pests from damaging the apples."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Apples fully ripen and are ready for harvesting. The fruit's size, color, and taste indicate its ripeness. This is the stage where apples can be picked, stored, and consumed.",
                "care_tips": [
                  "Harvest apples when they are firm and fully colored, depending on the variety.",
                  "Store apples in a cool, dry place or refrigerated conditions to maintain freshness.",
                  "If growing in a cold region, protect the tree from frost using covers or wrapping the trunk."
                ]
              }
            ]

          }
                          
    ,
    
        {
            "id": "mango",
            "name": "Mango",
            "scientific_name": "Mangifera indica",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743514293/mango_yagbai.png",
            
            "growth_stages": [
              {
                "stage_name": "Seed Germination Stage",
                "description": "A mango seed begins to sprout, developing its first roots and a small shoot that will grow into a seedling. The process can take 2-4 weeks, depending on temperature and moisture levels.",
                "care_tips": [
                  "Soak the mango seed in water for 24 hours before planting to enhance germination.",
                  "Plant in well-draining soil and keep the environment warm (25-35°C) for optimal growth.",
                  "Keep the soil consistently moist but avoid overwatering."
                ]
              },
              {
                "stage_name": "Seedling Stage",
                "description": "The young mango seedling starts developing a few leaves and a stronger root system. This is a delicate stage that requires proper care to ensure survival.",
                "care_tips": [
                  "Provide at least 6-8 hours of direct sunlight daily.",
                  "Water moderately to maintain soil moisture, but avoid waterlogging.",
                  "Protect the seedling from strong winds and pests using organic repellents."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The mango tree begins to grow rapidly, producing more leaves and a stronger stem. The root system expands to support further development.",
                "care_tips": [
                  "Apply organic compost or a balanced fertilizer to boost growth.",
                  "Prune unhealthy branches to shape the tree and improve airflow.",
                  "Ensure deep watering during dry periods to support root growth."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "The mature tree produces clusters of small yellowish flowers. Pollination occurs through insects or wind, leading to fruit formation.",
                "care_tips": [
                  "Encourage pollinators like bees for better fruit set.",
                  "Avoid excessive nitrogen fertilizer as it can reduce flowering.",
                  "Protect flowers from pests using organic sprays."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "Tiny mangoes start forming and gradually grow in size. The fruit accumulates sugars and nutrients, leading to ripening.",
                "care_tips": [
                  "Ensure proper irrigation, especially during fruit development, to prevent fruit drop.",
                  "Apply potassium-rich fertilizers to enhance fruit quality.",
                  "Use protective netting to prevent birds and insects from damaging the fruit."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Mangoes reach full maturity, developing their characteristic color, aroma, and sweetness. The fruit is ready for harvesting based on its variety.",
                "care_tips": [
                  "Harvest mangoes when they emit a fruity aroma and have a slightly soft texture.",
                  "Handle fruits gently to avoid bruising and store them in a cool place.",
                  "Post-harvest, prune the tree lightly to prepare it for the next season."
                ]
              }
            ]
          }
          
    ,
    
        {
            "id": "banana",
            "name": "Banana",
            "scientific_name": "Musa spp.",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743515488/banana_li9vbc.png",
            "growth_stages": [
              {
                "stage_name": "Germination Stage",
                "description": "The banana plant starts from a rhizome or sucker rather than a seed. During this stage, roots and shoots begin emerging, forming the foundation for plant growth.",
                "care_tips": [
                  "Keep the soil consistently moist but not waterlogged to encourage healthy root formation.",
                  "Plant the rhizome in well-draining, nutrient-rich soil for optimal growth.",
                  "Ensure the plant receives at least 8-10 hours of sunlight daily."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The banana plant rapidly grows leaves, forming a thick pseudostem. The plant stores energy for future fruit production.",
                "care_tips": [
                  "Apply nitrogen-rich fertilizers to promote lush leaf growth.",
                  "Water deeply and consistently, as bananas require a lot of moisture.",
                  "Remove any weeds or competing plants to reduce nutrient competition."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "A large, purple, cone-shaped inflorescence (flower bud) emerges from the top of the pseudostem, producing clusters of banana flowers.",
                "care_tips": [
                  "Support the plant with stakes if necessary to prevent it from toppling over.",
                  "Ensure sufficient phosphorus and potassium levels to encourage healthy flowering.",
                  "Monitor for pests like aphids and use organic insecticides if needed."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "The flowers transform into small, green bananas that gradually enlarge and develop their characteristic shape.",
                "care_tips": [
                  "Provide consistent watering to prevent fruit drop.",
                  "Remove excess suckers to direct nutrients toward the developing fruit.",
                  "Cover banana bunches with bags to protect against pests and harsh weather."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Bananas ripen and turn from green to yellow. They can be harvested once they reach the desired size and color.",
                "care_tips": [
                  "Harvest bananas when they are fully grown but still slightly green for better post-harvest ripening.",
                  "Cut the entire bunch carefully and store bananas in a cool, dry place.",
                  "After harvesting, cut down the mother plant to allow new suckers to grow."
                ]
              }
            ]
          }
              
    ,
    
        {
            "id": "guava",
            "name": "Guava",
            "scientific_name": "Psidium guajava",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743515893/guava_eqse7r.png",
            "growth_stages": [
              {
                "stage_name": "Seed Germination Stage",
                "description": "Guava seeds begin to sprout when provided with warm and moist conditions. Small roots and shoots emerge from the seed.",
                "care_tips": [
                  "Keep the soil consistently moist but avoid waterlogging.",
                  "Provide partial sunlight until the seedlings develop strong roots.",
                  "Use organic compost to enhance soil fertility."
                ]
              },
              {
                "stage_name": "Seedling Stage",
                "description": "The guava plant starts developing true leaves, and the root system expands. It establishes itself as a young plant.",
                "care_tips": [
                  "Water regularly, ensuring the soil remains slightly moist.",
                  "Protect young plants from strong winds and excessive heat.",
                  "Apply nitrogen-based fertilizers for healthy leaf development."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The plant grows vigorously, developing a strong trunk and a bushy canopy of leaves.",
                "care_tips": [
                  "Prune weak or dead branches to encourage proper growth.",
                  "Apply balanced fertilizers to support leaf and branch development.",
                  "Water deeply but infrequently to encourage deep root growth."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "Guava trees produce small white flowers, which later develop into fruits. Pollination can occur naturally via insects or manually.",
                "care_tips": [
                  "Encourage pollinators like bees to aid in fruit set.",
                  "Water regularly to prevent flower drop.",
                  "Protect flowers from pests using organic insecticides."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "Fertilized flowers develop into small green guavas that gradually increase in size, changing color and texture.",
                "care_tips": [
                  "Provide adequate potassium-rich fertilizers to support fruit growth.",
                  "Ensure ample sunlight exposure for proper ripening.",
                  "Use protective netting to prevent fruit damage from birds and insects."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Guavas ripen and turn yellow or remain green depending on the variety. They become soft and aromatic, ready for harvesting.",
                "care_tips": [
                  "Harvest guavas when they yield slightly to gentle pressure.",
                  "Store ripe guavas in a cool, dry place or refrigerate to extend freshness.",
                  "Prune the tree post-harvest to maintain shape and promote new growth."
                ]
              }
            ]
          }
          
    ,
        {
            "id": "grapes",
            "name": "Grapes",
            "scientific_name": "Vitis vinifera",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743526259/grapes_yxiupx.png",
            "growth_stages": [
              {
                "stage_name": "Seed Germination Stage",
                "description": "Grape seeds begin to germinate when exposed to suitable moisture and temperature conditions. Small roots and shoots start to emerge.",
                "care_tips": [
                  "Ensure the soil remains moist but not overly wet.",
                  "Provide adequate warmth, around 20-25°C, to encourage germination.",
                  "Use well-draining soil rich in organic matter."
                ]
              },
              {
                "stage_name": "Seedling Stage",
                "description": "The young grapevine starts developing its first true leaves and establishes a root system.",
                "care_tips": [
                  "Water regularly to maintain slight soil moisture.",
                  "Expose the plant to at least 6-8 hours of sunlight daily.",
                  "Protect young seedlings from strong winds and pests."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The grapevine rapidly grows, producing strong shoots, leaves, and tendrils to support climbing.",
                "care_tips": [
                  "Provide a trellis or support for proper vine growth.",
                  "Apply nitrogen-rich fertilizers to encourage healthy foliage.",
                  "Prune excess shoots to direct energy towards fruit production."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "Small clusters of flowers appear on the vine, which eventually develop into grape berries after successful pollination.",
                "care_tips": [
                  "Encourage pollinators like bees to aid in flower fertilization.",
                  "Avoid excessive nitrogen fertilizers at this stage to prevent excessive foliage growth over flowers.",
                  "Ensure adequate sunlight and air circulation to reduce fungal diseases."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "Tiny green grape berries start forming and gradually grow in size, changing color and texture depending on the variety.",
                "care_tips": [
                  "Provide potassium-rich fertilizers to enhance fruit quality.",
                  "Thin out excess grape clusters to ensure better fruit size and ripening.",
                  "Protect developing grapes from birds and insects using netting."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Grapes ripen and develop their characteristic color and sweetness, ready for harvesting.",
                "care_tips": [
                  "Harvest grapes when they reach their full sweetness and color, as they do not ripen further after picking.",
                  "Store grapes in a cool place or refrigerate to extend shelf life.",
                  "Prune the vine post-harvest to promote new growth for the next season."
                ]
              }
            ]
          }
         ,
            
        {   
            "id": "orange",
            "name": "Orange",
            "scientific_name": "Citrus × sinensis",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743532093/orange_zmbtmn.png",
            "growth_stages": [
              {
                "stage_name": "Seed Germination Stage",
                "description": "Orange seeds begin to germinate when provided with proper warmth and moisture. Small roots and shoots emerge as the plant starts developing.",
                "care_tips": [
                  "Keep the soil consistently moist but not waterlogged.",
                  "Maintain a temperature of around 20-30°C for optimal germination.",
                  "Use nutrient-rich, well-draining soil for better growth."
                ]
              },
              {
                "stage_name": "Seedling Stage",
                "description": "The young orange plant develops its first set of true leaves, and the root system expands for better nutrient absorption.",
                "care_tips": [
                  "Ensure the seedling receives at least 6-8 hours of sunlight daily.",
                  "Water regularly, allowing the soil to dry slightly between watering.",
                  "Protect seedlings from extreme weather and pests."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The plant grows vigorously, developing a strong stem and branches, as well as a dense canopy of leaves.",
                "care_tips": [
                  "Apply balanced fertilizers to encourage healthy foliage growth.",
                  "Prune weak or overcrowded branches to improve air circulation.",
                  "Provide adequate water to support deep root development."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "The orange tree produces small, fragrant white flowers that will eventually develop into fruits if pollination occurs.",
                "care_tips": [
                  "Encourage pollinators such as bees to enhance fruit set.",
                  "Ensure consistent watering, as water stress can cause flower drop.",
                  "Avoid excessive use of nitrogen fertilizers to prevent excessive leaf growth."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "Pollinated flowers develop into small green oranges, which grow larger and begin changing color as they ripen.",
                "care_tips": [
                  "Provide potassium-rich fertilizers to enhance fruit development and sweetness.",
                  "Ensure adequate sunlight exposure for uniform ripening.",
                  "Use organic pest control methods to protect developing fruits."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Oranges reach full ripeness, developing their characteristic color, flavor, and juiciness, making them ready for harvesting.",
                "care_tips": [
                  "Harvest oranges when they reach full color and have a firm texture.",
                  "Store harvested oranges in a cool, dry place to maintain freshness.",
                  "Prune the tree after harvest to promote new growth for the next season."
                ]
              }
            ]
          },
          {
            "id": "pomegranate",
            "name": "Pomegranate",
            "scientific_name": "Punica granatum",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743532749/pomegranate_gskkjz.png",
            "growth_stages": [
              {
                "stage_name": "Seed Germination Stage",
                "description": "Pomegranate seeds begin to germinate when provided with proper warmth and moisture. Small roots and shoots emerge as the plant starts developing.",
                "care_tips": [
                  "Keep the soil consistently moist but not waterlogged.",
                  "Maintain a temperature of around 20-30°C for optimal germination.",
                  "Use well-draining soil rich in organic matter for better growth."
                ]
              },
              {
                "stage_name": "Seedling Stage",
                "description": "The young pomegranate plant develops its first true leaves, and the root system expands for better nutrient absorption.",
                "care_tips": [
                  "Ensure the seedling receives at least 6-8 hours of sunlight daily.",
                  "Water regularly, allowing the soil to dry slightly between watering.",
                  "Protect seedlings from extreme weather and pests."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The plant grows vigorously, developing a strong stem, branches, and a dense canopy of leaves.",
                "care_tips": [
                  "Apply balanced fertilizers to encourage healthy foliage growth.",
                  "Prune weak or overcrowded branches to improve air circulation.",
                  "Provide adequate water to support deep root development."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "The pomegranate tree produces bright red or orange flowers that will eventually develop into fruits if pollination occurs.",
                "care_tips": [
                  "Encourage pollinators such as bees to enhance fruit set.",
                  "Ensure consistent watering, as water stress can cause flower drop.",
                  "Avoid excessive nitrogen fertilizers to prevent excessive leaf growth."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "Pollinated flowers develop into small green pomegranates, which grow larger and begin changing color as they ripen.",
                "care_tips": [
                  "Provide potassium-rich fertilizers to enhance fruit development and sweetness.",
                  "Ensure adequate sunlight exposure for uniform ripening.",
                  "Use organic pest control methods to protect developing fruits."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Pomegranates reach full ripeness, developing their characteristic red color and juicy seeds, making them ready for harvesting.",
                "care_tips": [
                  "Harvest pomegranates when they develop a deep color and make a metallic sound when tapped.",
                  "Store harvested pomegranates in a cool, dry place or refrigerate to maintain freshness.",
                  "Prune the tree after harvest to promote new growth for the next season."
                ]
              }
            ]
          },
          {
            "id": "papaya",
            "name": "Papaya",
            "scientific_name": "Carica papaya",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743533436/papaya_fkzout.png",
            "growth_stages": [
              {
                "stage_name": "Seed Germination Stage",
                "description": "Papaya seeds begin to germinate when provided with proper warmth and moisture. Small roots and shoots emerge as the plant starts developing.",
                "care_tips": [
                  "Keep the soil consistently moist but not waterlogged.",
                  "Maintain a temperature of around 25-30°C for optimal germination.",
                  "Use well-draining soil rich in organic matter for better growth."
                ]
              },
              {
                "stage_name": "Seedling Stage",
                "description": "The young papaya plant develops its first true leaves, and the root system expands for better nutrient absorption.",
                "care_tips": [
                  "Ensure the seedling receives at least 6-8 hours of sunlight daily.",
                  "Water regularly, allowing the soil to dry slightly between watering.",
                  "Protect seedlings from extreme weather and pests."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The plant grows rapidly, developing a thick trunk and large lobed leaves.",
                "care_tips": [
                  "Apply balanced fertilizers to encourage strong foliage and stem growth.",
                  "Water regularly, ensuring deep root penetration.",
                  "Thin out excess seedlings to allow healthy plants to thrive."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "The papaya tree produces small yellow or white flowers that will eventually develop into fruits if pollination occurs.",
                "care_tips": [
                  "Encourage pollinators such as bees to improve fruit set.",
                  "Avoid overwatering to prevent flower drop.",
                  "Remove weak or damaged flowers to promote strong fruit development."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "Pollinated flowers develop into small green papayas, which grow larger and begin changing color as they ripen.",
                "care_tips": [
                  "Apply potassium-rich fertilizers to enhance fruit growth and sweetness.",
                  "Ensure adequate sunlight exposure for uniform ripening.",
                  "Use organic pest control methods to protect developing fruits."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Papayas reach full ripeness, developing their characteristic yellow-orange color and soft flesh, making them ready for harvesting.",
                "care_tips": [
                  "Harvest papayas when they start turning yellow and feel slightly soft.",
                  "Store harvested papayas at room temperature or refrigerate to maintain freshness.",
                  "Prune the tree after harvest to encourage new growth for the next season."
                ]
              }
            ]
          }
          ,
          {
            "id": "chikoo",
            "name": "Chikoo",
            "scientific_name": "Manilkara zapota",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743533968/chikoo_gf2a3m.png",
            "growth_stages": [
              {
                "stage_name": "Seed Germination Stage",
                "description": "Chikoo seeds begin to germinate when provided with adequate warmth and moisture. Small roots and shoots emerge as the plant starts developing.",
                "care_tips": [
                  "Keep the soil consistently moist but not waterlogged.",
                  "Maintain a temperature of around 25-30°C for optimal germination.",
                  "Use well-draining soil rich in organic matter for better growth."
                ]
              },
              {
                "stage_name": "Seedling Stage",
                "description": "The young chikoo plant develops its first true leaves, and the root system expands for better nutrient absorption.",
                "care_tips": [
                  "Ensure the seedling receives at least 6-8 hours of sunlight daily.",
                  "Water regularly, allowing the soil to dry slightly between watering.",
                  "Protect seedlings from extreme weather and pests."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The plant grows steadily, developing a strong stem, deep roots, and lush green leaves.",
                "care_tips": [
                  "Apply balanced fertilizers to encourage healthy foliage and stem growth.",
                  "Water regularly but avoid overwatering to prevent root rot.",
                  "Prune excess growth to maintain a strong tree structure."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "The chikoo tree produces small, bell-shaped flowers that will eventually develop into fruits if pollination occurs.",
                "care_tips": [
                  "Encourage pollinators such as bees to improve fruit set.",
                  "Avoid excessive nitrogen fertilizers to prevent excessive leaf growth at the expense of flowers.",
                  "Maintain consistent watering to prevent flower drop."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "Pollinated flowers develop into small green chikoos, which grow larger and begin changing color as they ripen.",
                "care_tips": [
                  "Apply potassium-rich fertilizers to enhance fruit development and sweetness.",
                  "Ensure ample sunlight exposure for even ripening.",
                  "Protect fruits from pests using organic pest control methods."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Chikoos reach full ripeness, developing their characteristic brown skin and sweet, grainy flesh, making them ready for harvesting.",
                "care_tips": [
                  "Harvest chikoos when they are slightly soft to the touch and fully brown.",
                  "Store harvested chikoos at room temperature or refrigerate to maintain freshness.",
                  "Prune the tree after harvest to promote healthy new growth for the next season."
                ]
              }
            ]
          },

          {
            "id": "watermelon",
            "name": "Watermelon",
            "scientific_name": "Citrullus lanatus",
            "image": "https://res.cloudinary.com/ddlu9qnlg/image/upload/v1743534408/watermelon_qkuye2.png",
            "growth_stages": [
              {
                "stage_name": "Seed Germination Stage",
                "description": "Watermelon seeds begin to germinate in warm soil, sprouting small roots and shoots as they start developing into seedlings.",
                "care_tips": [
                  "Plant seeds in well-draining soil with temperatures above 21°C.",
                  "Keep the soil consistently moist but not waterlogged.",
                  "Ensure ample sunlight for strong seedling growth."
                ]
              },
              {
                "stage_name": "Seedling Stage",
                "description": "The young watermelon plant develops its first true leaves, and the root system expands for better nutrient absorption.",
                "care_tips": [
                  "Provide at least 6-8 hours of direct sunlight daily.",
                  "Water regularly and avoid overwatering to prevent damping-off disease.",
                  "Thin out weak seedlings to allow strong plants to grow."
                ]
              },
              {
                "stage_name": "Vegetative Growth Stage",
                "description": "The plant grows vigorously, developing vines, large lobed leaves, and strong roots.",
                "care_tips": [
                  "Apply nitrogen-rich fertilizers to encourage strong vine and leaf growth.",
                  "Train vines to spread properly to optimize space and sunlight exposure.",
                  "Keep weeds under control to reduce competition for nutrients."
                ]
              },
              {
                "stage_name": "Flowering Stage",
                "description": "The watermelon plant produces bright yellow flowers, which need pollination to develop into fruits.",
                "care_tips": [
                  "Encourage pollinators like bees or manually pollinate flowers.",
                  "Avoid overwatering, as excessive moisture can cause flower drop.",
                  "Apply phosphorus-rich fertilizers to promote healthy flower development."
                ]
              },
              {
                "stage_name": "Fruit Development Stage",
                "description": "After pollination, small watermelons begin to form and gradually increase in size, developing their signature green rind.",
                "care_tips": [
                  "Provide consistent watering to prevent cracking and ensure juicy fruits.",
                  "Use mulch to retain soil moisture and regulate temperature.",
                  "Protect developing fruits from direct soil contact by placing straw or boards underneath."
                ]
              },
              {
                "stage_name": "Maturity & Harvesting Stage",
                "description": "Watermelons reach full ripeness, displaying a deep green rind with a yellowish underside where they rest on the ground.",
                "care_tips": [
                  "Harvest when the tendril closest to the fruit turns brown and dries out.",
                  "Tap the watermelon—it should produce a deep, hollow sound when ripe.",
                  "Store harvested watermelons in a cool, dry place or refrigerate for extended freshness."
                ]
              }
            ]
          }    
];

async function addFruitsToFirestore() {
    for (let fruit of fruits) {
        try {
            await setDoc(doc(collection(db, "fruits"), fruit.id), fruit);
            console.log(`Added ${fruit.name}`);
        } catch (error) {
            console.error(`Error adding ${fruit.name}:`, error);
        }
    }
}


addFruitsToFirestore();


