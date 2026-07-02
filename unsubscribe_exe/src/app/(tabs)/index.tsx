import { globalStyles } from "@/styles/global";
import { Text, ScrollView, View, StyleSheet, Image, useWindowDimensions, FlatList } from "react-native";
import fetchProducts from "@/utils/utils";
import { Product  } from "@/utils/utils";
import { FrustrationContext } from "../_layout";
import { useContext, useEffect, useState } from "react";

interface InterestProduct {
  id: number,
  title: string,
  slug: string,
  price: number,
  description: string,
  category: {id: number, name: string, slug: string, image: string, creationAt: string, updatedAt: string},
  images: string,
  creationAt: string,
  updatedAt: string
  discount?: number,
  discountPercentage?: number
}

const Home = () => {

  const { startCounting } = useContext(FrustrationContext);

  // starts the counter for clicks
  useEffect(() => {
    startCounting();
  }, [])

  const [products, setProducts] = useState<Product[]>([]);
  const [interestProd, setInterestProducts] = useState<InterestProduct[]>([]);

  // generates random discounts for products
  const addDiscounts = (arr: InterestProduct[]) => {
    arr.map((entry) => {
      const randomDiscount = Math.trunc(Math.random() * (60 - 10 + 1) + 10);
      const discountVal = entry.price * (randomDiscount / 100)
      const discountString = (entry.price - discountVal).toFixed(2)
      entry.discount = Number(discountString);
      entry.discountPercentage = Math.trunc(discountVal);
    })
    return arr
  }

  // fetches product data from api
  useEffect(() => {
    const loadData = async () => {
      const dataProducts = await fetchProducts(`https://fakestoreapi.com/products`);
      const dataInterest = await fetchProducts(`https://api.escuelajs.co/api/v1/products`);
      setProducts(dataProducts);
      setInterestProducts(addDiscounts(dataInterest));
    }
    loadData();
  }, [])

  // layout variables
  const { width } = useWindowDimensions(); 
  const PADDING = 10;
  const SPACING = 15;
  const CARD_WIDTH = width - (2 * PADDING);
  const CARD_WIDTH_SMALL = (width - (PADDING * 2) - SPACING) / 2;

  return (
      <ScrollView contentContainerStyle={[globalStyles.container, {justifyContent: "flex-start", paddingTop: 10}]}>
        <View style={{width: "100%"}}>
          <Text style={[homeStyles.titles, { paddingHorizontal: PADDING }]}>New Deals</Text>
          
          <FlatList
            data={products}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH + SPACING}
            decelerationRate="fast"
            contentContainerStyle={{ paddingHorizontal: PADDING, paddingTop: 10 }}
            keyExtractor={(item) => item.id.toString()} 
            renderItem={({ item: entry }) => (
              <View style={{ width: CARD_WIDTH, marginRight: SPACING }}>
                <View style={{width: "100%"}}>
                  <Image
                    style={homeStyles.imageStyle}
                    source={{uri: entry.image}}
                    resizeMode="contain"
                  />
                  <View style={homeStyles.labelContainer}>
                    <Text style={homeStyles.labelText}>
                      {Math.trunc(Math.random() * (60 - 10) + 10)}% off!
                    </Text>
                  </View>
                </View>
              </View>
            )}
          />
        </View>
        <View style={{width: "100%", paddingVertical: 20}}>
          <Text style={[homeStyles.titles, { paddingHorizontal: PADDING }]}>
            This might interest you
          </Text>
          <FlatList 
            data={interestProd}
            horizontal 
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH_SMALL + SPACING} 
            decelerationRate="fast"
            contentContainerStyle={{ paddingHorizontal: PADDING, paddingTop: 10 }} 
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item: entry }) => (
              <View style={{ width: CARD_WIDTH_SMALL, marginRight: SPACING }}>
                <View style={{width: "100%"}}>
                  <Image
                      style={[homeStyles.imageStyle, { aspectRatio: 3 / 4 }]} 
                      source={{uri: entry.images[0]}}
                      resizeMode="cover" 
                    />
                  <Text style={{textAlign: "center", textTransform: "uppercase", justifyContent: "center", minHeight: 40,}} numberOfLines={2}>{entry.title}</Text>
                  <Text style={{fontWeight: "bold"}}>JUST {entry?.discount}€</Text>
                  <Text style={{fontWeight: "bold", color: "red"}}>-{entry?.discountPercentage}% off!</Text>
                </View>
              </View>
            )}
          />
        </View>
      </ScrollView>
  );
}

export default Home

const homeStyles = StyleSheet.create({
    text: {
      fontWeight: "bold"
    },
    titles: {
        fontWeight: "bold",
        fontSize: 32,
    },
    container: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: "100%",
        paddingLeft: 20,
        paddingRight: 20,
    },
    imageStyle: {
      width: "100%",
      aspectRatio: 1, 
      borderRadius: 8,
      backgroundColor: '#e5e7eb'
    }, 
    labelContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#B12704',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    zIndex: 1, 
  },
  labelText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
