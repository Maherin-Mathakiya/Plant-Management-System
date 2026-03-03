import { db } from "./firebase.js";
import { collection, doc, setDoc } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

const flowers = [
    {
        id: "rose",
        name: "Rose",
        scientific_name: "Rosa ",
        image: "https://res.cloudinary.com/dorhnlezc/image/upload/v1743582620/rose_aaxua0.png",
        growth_stages: [
          {
            stage_name: "Seed Germination Stage",
            description: "Rose seeds take time to germinate, requiring stratification (cold treatment) before sprouting. Once the seeds break dormancy, they develop into tiny seedlings with their first leaves.",
            care_tips: [
              "Stratify seeds by keeping them in a moist, cold environment (1-5°C) for 6-8 weeks.",
              "Plant seeds in well-draining soil with indirect sunlight to support early growth.",
              "Keep the soil consistently moist but avoid overwatering."
            ]
          },
          {
            stage_name: "Seedling Stage",
            description: "The seedling starts growing its first true leaves, developing a stronger root system. This stage is delicate and requires proper care to avoid fungal diseases.",
            care_tips: [
              "Ensure 4-6 hours of sunlight daily for healthy seedling growth.",
              "Use a light, well-draining soil mix to prevent root rot.",
              "Apply a mild organic fertilizer once the seedling has a few sets of leaves."
            ]
          },
          {
            stage_name: "Vegetative Growth Stage",
            description: "The rose plant starts growing strong stems, more leaves, and a bushy structure. At this stage, the plant focuses on root and foliage development.",
            care_tips: [
              "Water deeply but infrequently to promote deep root growth.",
              "Prune weak or damaged stems to encourage healthy growth.",
              "Apply balanced fertilizer (10-10-10) every few weeks to support leaf and stem development."
            ]
          },
          {
            stage_name: "Budding & Flowering Stage",
            description: "The plant develops buds that eventually bloom into roses. Proper care is essential to ensure vibrant, healthy flowers.",
            care_tips: [
              "Ensure at least 6 hours of direct sunlight for optimal flowering.",
              "Deadhead (remove spent flowers) regularly to encourage continuous blooming.",
              "Protect buds from pests like aphids and mites using organic insecticides."
            ]
          },
          {
            stage_name: "Maturity & Reproduction Stage",
            description: "Fully bloomed roses reach maturity. If left on the plant, flowers can produce rose hips, which contain seeds for reproduction.",
            care_tips: [
              "Harvest flowers at their peak for fresh use or drying.",
              "If growing for rose hips, allow flowers to remain on the plant after blooming.",
              "Prepare the plant for dormancy in colder regions by mulching around the base."
            ]
          }
        ]
      }
    ,
      {
        id: "lotus",
        name: "Lotus",
        scientific_name: "Nelumbo nucifera",
        image: "https://res.cloudinary.com/dorhnlezc/image/upload/v1743582648/lotus_hialp7.png",
        growth_stages: [
          {
            stage_name: "Seed Germination Stage",
            description: "Lotus seeds have a hard outer shell and require scarification (scratching the surface) to aid germination. Once the shell is broken, the seed absorbs water and starts sprouting.",
            care_tips: [
              "Gently file or scratch the seed coat to speed up germination.",
              "Place the seed in warm, clean water and change the water daily.",
              "Once sprouted, transfer the seedling to shallow water with soft soil."
            ]
          },
          {
            stage_name: "Seedling Stage",
            description: "The sprouted seed develops its first leaves, which float on the water surface. The roots begin to anchor in the soil at the bottom.",
            care_tips: [
              "Ensure the seedling is in 2-4 inches of water with nutrient-rich soil.",
              "Protect the young plant from strong currents or disturbances.",
              "Provide at least 6 hours of sunlight daily for healthy growth."
            ]
          },
          {
            stage_name: "Vegetative Growth Stage",
            description: "The lotus plant develops larger leaves and stronger stems. The roots spread deeper into the soil, and the plant prepares for flowering.",
            care_tips: [
              "Increase water depth gradually as the plant grows taller.",
              "Apply organic fertilizers like compost or aquatic plant fertilizer.",
              "Keep the water clean and free from algae buildup."
            ]
          },
          {
            stage_name: "Flowering Stage",
            description: "Lotus flowers start blooming, displaying their iconic pink or white petals. Flowers open during the day and close at night.",
            care_tips: [
              "Ensure at least 6-8 hours of direct sunlight daily.",
              "Avoid disturbing the plant during the flowering phase.",
              "Remove faded flowers to encourage continuous blooming."
            ]
          },
          {
            stage_name: "Maturity & Seed Formation Stage",
            description: "After flowering, the lotus develops seed pods containing seeds. These seeds can be harvested for propagation or left to fall into the water naturally.",
            care_tips: [
              "Harvest mature seed pods if propagation is desired.",
              "If grown in cold climates, move the plant indoors during winter.",
              "Trim old leaves and stems to promote new growth in the next season."
            ]
          }
        ]
      }
    ,
      {
        id: "mogra",
        name: "Mogra",
        scientific_name: "Jasminum sambac",
        image: "https://res.cloudinary.com/dorhnlezc/image/upload/v1743582668/mogra_uwyzec.png",
        growth_stages: [
          {
            stage_name: "Seed Germination Stage",
            description: "Mogra seeds are slow to germinate and require warm, moist conditions. However, it is more commonly propagated through cuttings or layering.",
            care_tips: [
              "Soak seeds in warm water for 24 hours before planting.",
              "Plant seeds in well-draining soil and keep them moist.",
              "Maintain a temperature of 20-25°C for optimal germination."
            ]
          },
          {
            stage_name: "Cutting & Root Development Stage",
            description: "Most mogra plants are grown from stem cuttings, which root in soil or water. New roots form, establishing the plant.",
            care_tips: [
              "Take a healthy stem cutting (6-8 inches) and remove lower leaves.",
              "Dip the cutting in rooting hormone and plant in moist soil.",
              "Keep the soil moist and place in a warm, shaded area until roots form."
            ]
          },
          {
            stage_name: "Seedling & Early Growth Stage",
            description: "The plant starts developing new shoots, leaves, and a stronger root system, preparing for vegetative growth.",
            care_tips: [
              "Ensure 4-6 hours of sunlight daily for healthy growth.",
              "Water regularly but avoid overwatering to prevent root rot.",
              "Apply a balanced fertilizer once a month to support early growth."
            ]
          },
          {
            stage_name: "Vegetative Growth Stage",
            description: "The plant produces more stems, leaves, and branches, growing into a healthy bush. This stage prepares the plant for flowering.",
            care_tips: [
              "Prune regularly to encourage bushy growth and remove weak stems.",
              "Use nitrogen-rich fertilizers to promote foliage development.",
              "Provide well-draining soil and full sunlight for best growth."
            ]
          },
          {
            stage_name: "Budding Stage",
            description: "The plant starts developing flower buds, which will bloom into fragrant mogra flowers.",
            care_tips: [
              "Reduce nitrogen fertilizer and switch to phosphorus-rich fertilizer to enhance flowering.",
              "Ensure the plant receives at least 6 hours of sunlight daily.",
              "Water consistently but avoid wetting the buds to prevent fungal infections."
            ]
          },
          {
            stage_name: "Flowering Stage",
            description: "The mogra plant blooms, producing highly fragrant white flowers that are commonly used in garlands and perfumes.",
            care_tips: [
              "Pluck flowers regularly to encourage continuous blooming.",
              "Provide adequate sunlight and moisture for best flower quality.",
              "Protect the plant from pests like aphids using organic insecticides."
            ]
          },
          {
            stage_name: "Maturity & Seasonal Dormancy Stage",
            description: "After a flowering season, the plant enters a rest phase where growth slows down, especially in colder climates.",
            care_tips: [
              "Reduce watering in the dormant season, but do not let the soil dry out completely.",
              "Prune back old branches to prepare for the next growing season.",
              "Apply compost or organic fertilizer before the next growing phase to enrich the soil."
            ]
          }
        ]
      }
    ,
      {
        id: "sunflower",
        name: "Sunflower",
        scientific_name: "Helianthus annuus",
        image: "https://res.cloudinary.com/dorhnlezc/image/upload/v1743582771/sunflower_prx2ca.png",
        growth_stages: [
          {
            stage_name: "Seed Germination",
            description: "Sunflower seeds absorb water and begin sprouting. The first root (radicle) emerges, followed by the shoot breaking through the soil.",
            care_tips: [
              "Plant seeds in well-draining soil with good sunlight exposure.",
              "Keep the soil consistently moist but not waterlogged.",
              "Maintain soil temperature around 20-25°C for optimal germination."
            ]
          },
          {
            stage_name: "Seedling Development",
            description: "The first true leaves appear, and the plant starts growing upwards with a strong stem.",
            care_tips: [
              "Ensure the plant receives 6-8 hours of direct sunlight daily.",
              "Water deeply but infrequently to promote root development.",
              "Protect young seedlings from pests like slugs and birds."
            ]
          },
          {
            stage_name: "Vegetative Growth",
            description: "The sunflower plant experiences rapid stem elongation and leaf expansion, preparing for bud formation.",
            care_tips: [
              "Apply nitrogen-rich fertilizer to encourage leafy growth.",
              "Stake taller plants to prevent bending in strong winds.",
              "Ensure even watering to support vigorous growth."
            ]
          },
          {
            stage_name: "Bud Formation",
            description: "A small bud appears at the top of the plant, which will later bloom into the characteristic sunflower head.",
            care_tips: [
              "Switch to phosphorus-rich fertilizer to support flower development.",
              "Reduce excessive nitrogen to prevent excessive leaf growth.",
              "Monitor for pests such as aphids and beetles."
            ]
          },
          {
            stage_name: "Flowering Stage",
            description: "The sunflower blooms, displaying its iconic yellow petals and dark center. Pollination occurs at this stage.",
            care_tips: [
              "Encourage pollinators like bees and butterflies.",
              "Water regularly, but avoid wetting the flowers directly.",
              "Protect flowers from birds if growing for seed production."
            ]
          },
          {
            stage_name: "Seed Maturation",
            description: "Petals start wilting, and seeds begin forming in the flower head. The plant diverts energy towards seed development.",
            care_tips: [
              "Reduce watering to prevent mold on developing seeds.",
              "Monitor seed heads for ripeness; they should turn brown and dry.",
              "Protect from birds using nets if harvesting seeds."
            ]
          },
          {
            stage_name: "Harvest & Drying",
            description: "Fully mature sunflower heads can be harvested for seeds. The plant begins to dry out, signaling the end of its life cycle.",
            care_tips: [
              "Cut flower heads when seeds are firm and fully developed.",
              "Hang flower heads in a dry, ventilated area to complete drying.",
              "Store harvested seeds in a cool, dry place for consumption or replanting."
            ]
          }
        ]
      }
    ,
     {
        id: "hibiscus",
        name: "Hibiscus",
        scientific_name: "Hibiscus rosa-sinensis",
        image: "https://res.cloudinary.com/dorhnlezc/image/upload/v1743582692/hibiscus_zrovs0.png",
        growth_stages: [
          {
            stage_name: "Seed Germination",
            description: "Hibiscus seeds absorb water and sprout, with the first root emerging, followed by the initial shoot.",
            care_tips: [
              "Soak seeds in warm water for 24 hours before planting to speed up germination.",
              "Plant in well-draining soil and keep the soil consistently moist.",
              "Provide a warm environment (20-30°C) for optimal sprouting."
            ]
          },
          {
            stage_name: "Seedling Growth",
            description: "The young hibiscus plant starts developing its first true leaves and a stronger root system.",
            care_tips: [
              "Ensure 6-8 hours of direct sunlight for healthy growth.",
              "Water deeply but allow the soil to slightly dry between waterings.",
              "Use a mild liquid fertilizer to boost early development."
            ]
          },
          {
            stage_name: "Vegetative Expansion",
            description: "The plant produces more leaves and stems, growing into a bushy structure.",
            care_tips: [
              "Prune weak or excessive growth to shape the plant.",
              "Apply nitrogen-rich fertilizers to promote lush foliage.",
              "Monitor for pests like aphids and mealybugs and take preventive action."
            ]
          },
          {
            stage_name: "Bud Formation",
            description: "Flower buds begin to emerge, preparing for blooming.",
            care_tips: [
              "Switch to phosphorus and potassium-rich fertilizer to enhance flowering.",
              "Ensure consistent watering but avoid overwatering.",
              "Protect from pests like bud borers that may affect blooming."
            ]
          },
          {
            stage_name: "Flowering Phase",
            description: "Hibiscus flowers bloom with vibrant colors, attracting pollinators.",
            care_tips: [
              "Provide full sunlight to maximize flowering potential.",
              "Water regularly but avoid wetting flowers directly to prevent fungal infections.",
              "Pluck wilted flowers to encourage continuous blooming."
            ]
          },
          {
            stage_name: "Seed & Pod Development",
            description: "After pollination, the flowers fade, and seed pods begin to form.",
            care_tips: [
              "Allow seed pods to dry on the plant before harvesting.",
              "Reduce watering slightly to promote seed maturity.",
              "Collect mature seeds for future planting if desired."
            ]
          },
          {
            stage_name: "Dormancy & Regrowth",
            description: "Hibiscus may enter a dormant phase, especially in cooler climates, before regrowth in the next season.",
            care_tips: [
              "Reduce watering and fertilization during dormancy.",
              "Prune back old growth to stimulate fresh shoots in the next cycle.",
              "Protect from frost by covering or moving potted plants indoors."
            ]
          }
        ]
      }
    ,
    {
        id: "lily",
        name: "Lily",
        scientific_name: "Lilium spp.",
        image: "https://res.cloudinary.com/dorhnlezc/image/upload/v1743582718/lily_i5ynev.png",
        growth_stages: [
          {
            stage_name: "Bulb Dormancy",
            description: "Lily bulbs remain dormant underground until the growing season begins, storing energy for future growth.",
            care_tips: [
              "Plant lily bulbs in well-draining soil during the fall or early spring.",
              "Ensure the planting depth is about 4-6 inches to protect from temperature extremes.",
              "Avoid overwatering to prevent bulb rot."
            ]
          },
          {
            stage_name: "Shoot Emergence",
            description: "New shoots break through the soil as the temperature warms, indicating the start of active growth.",
            care_tips: [
              "Keep the soil consistently moist but not soggy.",
              "Provide at least 6 hours of direct sunlight daily.",
              "Apply a balanced fertilizer to promote healthy growth."
            ]
          },
          {
            stage_name: "Leaf Development",
            description: "The plant produces long, slender leaves that help with photosynthesis and energy storage.",
            care_tips: [
              "Water regularly, especially during dry periods.",
              "Use mulch around the base to retain moisture and prevent weeds.",
              "Inspect for pests like aphids and treat them promptly."
            ]
          },
          {
            stage_name: "Bud Formation",
            description: "Flower buds start forming at the top of the stem, preparing for blooming.",
            care_tips: [
              "Reduce nitrogen-based fertilizers and switch to phosphorus-rich fertilizers.",
              "Support taller varieties with stakes to prevent bending.",
              "Keep an eye out for fungal diseases like botrytis and apply fungicide if needed."
            ]
          },
          {
            stage_name: "Flowering Stage",
            description: "The lily blooms, displaying its vibrant and fragrant flowers, attracting pollinators.",
            care_tips: [
              "Deadhead spent flowers to prolong the blooming period.",
              "Provide consistent moisture without overwatering.",
              "Protect blooms from strong winds to prevent damage."
            ]
          },
          {
            stage_name: "Seed & Bulb Formation",
            description: "After flowering, seeds and new bulbs start developing, preparing for the next growth cycle.",
            care_tips: [
              "Allow foliage to die back naturally, as it helps strengthen the bulb.",
              "If propagating, separate and replant small bulbs in fall.",
              "Reduce watering as the plant enters dormancy."
            ]
          },
          {
            stage_name: "Dormancy & Regeneration",
            description: "As winter approaches, the plant dies back, and the bulbs store energy for the next growing season.",
            care_tips: [
              "Cut back dead stems and foliage to keep the area tidy.",
              "Apply mulch to insulate bulbs from extreme cold.",
              "Avoid excessive watering to prevent bulb rot during dormancy."
            ]
          }
        ]
      }
    ,
    {
        id: "tuberosa",
        name: "Tuberose",
        scientific_name: "Polianthes tuberosa",
        image: "https://res.cloudinary.com/dorhnlezc/image/upload/v1743582802/tuberose_cosij0.png",
        growth_stages: [
          {
            stage_name: "Resting Bulb Phase",
            description: "Tuberose bulbs remain inactive during the cold season, storing energy for future growth.",
            care_tips: [
              "Store bulbs in a dry, cool place if replanting is needed.",
              "Avoid excessive moisture to prevent bulb rot.",
              "Plant bulbs in well-draining soil in early spring."
            ]
          },
          {
            stage_name: "Emerging Shoots",
            description: "The first signs of growth appear as small shoots break through the soil surface.",
            care_tips: [
              "Ensure 6-8 hours of direct sunlight for optimal growth.",
              "Water moderately to maintain soil moisture without waterlogging.",
              "Apply a balanced fertilizer to support early development."
            ]
          },
          {
            stage_name: "Foliage Expansion & Root Strengthening",
            description: "Long, slender leaves develop as the plant establishes a strong root system.",
            care_tips: [
              "Water deeply but infrequently to promote deep root growth.",
              "Use mulch to retain soil moisture and suppress weeds.",
              "Monitor for pests like aphids and apply organic insecticides if needed."
            ]
          },
          {
            stage_name: "Flower Spike Initiation",
            description: "The plant focuses on developing flower spikes that will soon bear buds.",
            care_tips: [
              "Switch to phosphorus-rich fertilizer to support bud formation.",
              "Stake taller plants to prevent bending under wind or heavy blooms.",
              "Protect buds from extreme weather conditions."
            ]
          },
          {
            stage_name: "Blooming Period",
            description: "Tuberose flowers fully bloom, releasing a strong fragrance and attracting pollinators.",
            care_tips: [
              "Deadhead spent flowers to encourage prolonged blooming.",
              "Water consistently to maintain healthy flowers.",
              "Avoid excessive nitrogen fertilizers at this stage to prevent excessive foliage growth."
            ]
          },
          {
            stage_name: "Seed Development & Bulb Nourishment",
            description: "After blooming, the plant channels its energy into seed production and strengthening bulbs for the next cycle.",
            care_tips: [
              "Allow leaves to wither naturally to store nutrients in the bulbs.",
              "Reduce watering as the plant enters dormancy.",
              "Harvest and store bulbs in a dry place if needed for replanting."
            ]
          },
          {
            stage_name: "Dormancy & Seasonal Renewal",
            description: "The plant enters a period of rest before beginning a new growth cycle in the next season.",
            care_tips: [
              "Cut back dried foliage and remove dead stems.",
              "Protect bulbs from extreme cold by applying mulch.",
              "Replant bulbs in favorable conditions to restart the cycle."
            ]
          }
        ]
      }
    ,
    {
        id: "marigold",
        name: "Marigold",
        scientific_name: "Tagetes spp.",
        image: "https://res.cloudinary.com/dorhnlezc/image/upload/v1743582733/merigold_nkuws9.png",
        growth_stages: [
          {
            stage_name: "Seedling Stage",
            description: "Marigold seeds germinate and sprout into small seedlings, showing the first signs of life.",
            care_tips: [
              "Plant marigold seeds in well-draining soil and keep the soil moist.",
              "Ensure the seedlings receive plenty of sunlight (6-8 hours daily).",
              "Water gently to avoid disturbing the delicate seedlings."
            ]
          },
          {
            stage_name: "Vegetative Growth",
            description: "The plant grows leaves and stems, establishing the base for future flowering. This stage is characterized by vigorous leaf development and root expansion.",
            care_tips: [
              "Fertilize with a balanced fertilizer to encourage healthy growth.",
              "Water regularly but avoid overwatering to prevent root rot.",
              "Prune any dead or yellowing leaves to promote new growth."
            ]
          },
          {
            stage_name: "Flower Bud Formation",
            description: "Flower buds begin to form at the top of the plant, signaling the start of the flowering process.",
            care_tips: [
              "Switch to a fertilizer high in phosphorus to encourage blooming.",
              "Protect the buds from pests like aphids and caterpillars.",
              "Ensure the plant has adequate spacing for air circulation to reduce disease risks."
            ]
          },
          {
            stage_name: "Full Bloom",
            description: "The marigold flowers open up fully, displaying vibrant yellow, orange, or red petals. This stage is the peak of the plant's flowering cycle.",
            care_tips: [
              "Deadhead spent flowers to encourage new blooms and prolong flowering.",
              "Water regularly, but be cautious not to overwater.",
              "Provide support to taller plants to prevent them from falling over."
            ]
          },
          {
            stage_name: "Seed Set",
            description: "After the flowers have bloomed, the plant begins to produce seeds for future growth. This stage is essential for the next generation of marigolds.",
            care_tips: [
              "Allow the flowers to naturally drop seeds or collect them for future planting.",
              "Stop fertilizing to allow the plant to focus on seed production.",
              "Avoid cutting back the plant too soon, as the seeds are important for the next crop."
            ]
          },
          {
            stage_name: "Plant Maturity",
            description: "The plant matures, with its leaves turning yellow and the flowers starting to fade. This stage marks the end of the plant’s growing season.",
            care_tips: [
              "Remove any dead or diseased plant material to maintain garden cleanliness.",
              "Prepare for the end of the growing season by harvesting seeds and discarding the plant after frost damage.",
              "Cut back the plant to ground level before winter to prevent disease and pests."
            ]
          }
        ]
      }
    ,
    {
        id: "pinwheelflower",
        name: "Pinwheel Flower",
        scientific_name: " Tabernaemontana divaricata ",
        image: "https://res.cloudinary.com/dorhnlezc/image/upload/v1743582749/pinwheel_qpuf9u.png",
        growth_stages: [
          {
            stage_name: "Germination",
            description: "The pinwheel flower seed begins to germinate, producing the first signs of life as the seed sprouts.",
            care_tips: [
              "Plant seeds in well-draining soil.",
              "Keep the soil moist but not waterlogged.",
              "Provide indirect sunlight during the germination process."
            ]
          },
          {
            stage_name: "Seedling Development",
            description: "The first true leaves begin to appear, and the plant starts developing its root system and stem structure.",
            care_tips: [
              "Ensure the plant receives adequate water and sunlight.",
              "Fertilize with a balanced nutrient solution.",
              "Protect young plants from strong winds and pests."
            ]
          },
          {
            stage_name: "Vegetative Growth",
            description: "The plant grows more leaves and develops a stronger stem, focusing on building a healthy structure for future blooming.",
            care_tips: [
              "Continue to provide moderate watering and sunlight.",
              "Apply a light, balanced fertilizer to encourage healthy vegetative growth.",
              "Trim any dead or damaged leaves to improve air circulation."
            ]
          },
          {
            stage_name: "Flower Bud Formation",
            description: "The plant begins to form buds that will soon bloom into the characteristic pinwheel flowers.",
            care_tips: [
              "Ensure the plant is receiving enough light and nutrients for proper bud development.",
              "Water regularly to support the formation of strong flower buds.",
              "Avoid overfertilizing, as it may result in poor flowering."
            ]
          },
          {
            stage_name: "Blooming",
            description: "The pinwheel flowers fully bloom, displaying their unique, spiral-shaped petals in vibrant colors.",
            care_tips: [
              "Water consistently, but avoid waterlogging the plant.",
              "Remove dead flowers regularly to encourage more blooms.",
              "Protect flowers from pests like aphids and caterpillars."
            ]
          },
          {
            stage_name: "Post-Bloom & Seed Production",
            description: "After the flowers have bloomed, the plant produces seeds that can be collected for propagation.",
            care_tips: [
              "Allow the plant to naturally drop seeds or collect them for planting.",
              "Stop fertilizing as the plant focuses on seed production.",
              "Cut back dead flowers to maintain a tidy appearance."
            ]
          }
        ]
      }          
];
async function addFlowersToFirestore() {
    for (let flower of flowers) {
        try {
            await setDoc(doc(collection(db, "flowers"), flower.id), flower);
            console.log(`Added ${flower.name} to Firestore`);
        } catch (error) {
            console.error(`Error adding ${flower.name}:`, error);
        }
    }
}


addFlowersToFirestore();
