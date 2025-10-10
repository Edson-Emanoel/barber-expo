import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Home() {
    return (
        <View style={styles.container}>
            {/* Header Topo */}
            <View style={styles.header}>
                <View style={styles.logo}>
                    <Ionicons name="cut" size={30} color="#5511DD" style={styles.cutLog} />
                    <Text style={styles.cutText}>TDW</Text>
                    <Text style={styles.cutText1}>BARBER</Text>
                </View>
                <Pressable style={styles.btnHeader}>
                    <FontAwesome name="bars" size={17.8} color="white" />
                </Pressable>
            </View>

            {/* Search */}
            <View style={styles.searchContainer}>
                <Text style={styles.searchText}>Olá, Muel</Text>
                <Text style={styles.searchText1}>Domingo, 05 de Outubro</Text>

                <View style={styles.searchInputContainer}>
                    <TextInput 
                        placeholder="Busque por uma Barbearia ..."
                        placeholderTextColor="#B0B0B0"
                        style={styles.searchInput}
                    />
                    <Pressable style={styles.btnSearch}>
                        <Ionicons name="search" size={18} color="#FFF" />
                    </Pressable>
                </View>
            </View>

            {/* Categorias */}
            <View style={styles.speciality}>
                <View style={styles.specialityText}>
                    <Ionicons name="cut" size={14} color="white" />
                    <Text style={styles.specialityText1}>Cabelo</Text>
                </View>

                <View style={styles.specialityText}>
                    <Image 
                        source={require('@/assets/images/icons/mustache.png')} 
                        style={{ width: 14, height: 14 }} 
                    />
                    <Text style={styles.specialityText1}>Barba</Text>
                </View>

                <View style={styles.specialityText}>
                    <Image 
                        source={require('@/assets/images/icons/razor.png')} 
                        style={{ width: 14, height: 14 }} 
                    />
                    <Text style={styles.specialityText1}>Acabamento</Text>
                </View>
            </View>

            <Text style={styles.specialityText2}>Escolha uma Barbearia</Text>

            {/* Cards */}
            <View style={styles.card}>  
                <View style={styles.cardItem}>
                    <View style={styles.cardItemImage}>
                        <Image
                            source={require('@/assets/images/card/01.png')}
                            style={styles.image}
                        />

                        <View style={styles.cardItemStar}>
                            <Ionicons name="star" size={12} style={styles.itemStar} />
                            <Text style={{ color: "white" }}>5.0</Text>
                        </View>
                    </View>

                    <View style={styles.cardItemDescription}>
                        <Text style={styles.cardItemTitulo}>Gilson's Barber</Text>
                        <Text style={styles.cardItemEndereco}>Rua Paulista N. 222</Text>
                    </View>
                        
                    <Pressable style={styles.cardBtn}>
                        <Text style={styles.cardBtnText}>Agendar Agora!</Text>  
                    </Pressable>
                </View>

                <View style={styles.cardItem}>
                    <View style={styles.cardItemImage}>
                        <Image
                            source={require('@/assets/images/card/20.png')}
                            style={styles.image}
                        />

                        <View style={styles.cardItemStar}>
                            <Ionicons name="star" size={12} style={styles.itemStar} />
                            <Text style={{ color: "white" }}>5.0</Text>
                        </View>
                    </View>

                    <View style={styles.cardItemDescription}>
                        <Text style={styles.cardItemTitulo}>Barber Bravos</Text>
                        <Text style={styles.cardItemEndereco}>Avenida Brasil</Text>
                    </View>
                        
                    <Pressable style={styles.cardBtn}>
                        <Text style={styles.cardBtnText}>Agendar Agora!</Text>  
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: "auto",
        flex: 1,
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "black"
    },
    //Header
    header: {
        width: "100%",
        height: 100,
        padding: 20,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#1D1D1D"
    },
    logo: {
        flexDirection: "row",
        alignItems: "center"
    },
    cutLog: {
        height: 30,
        width: 30,
        color: "#5511DD"
    },
    cutText: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#5511DD"
    },
    cutText1: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#CCC"
    },
    btnHeader: {
        padding: 4,
        borderRadius: 10
    },
    //Search Form
    searchContainer: {
        width: "100%",
        padding: 20,
    },
    searchText: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#FFF"
    },
    searchText1: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#FFF"
    },
    searchInputContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 20
    },
    searchInput: {
        width: "90%",
        padding: 9,
        fontSize: 16,
        borderRadius: 10,
        borderWidth: 1.7,
        borderColor: "#5511DD",
        color: "#FFF",
    },
    btnSearch: {
        width: 40,
        height: 40,
        padding: 6,
        marginLeft: 10,
        borderRadius: 10,
        backgroundColor: "#5511DD",
        alignItems: "center",
        justifyContent: "center"
    },
    //Categorias
    speciality: {
        padding: 20,
        width: "100%",
        flexDirection: "row",
        alignContent: "center",
        justifyContent: "space-between", 
    },
    specialityText: {
        padding: 10,
        gap: 4,
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 10,
        backgroundColor: "#1D1D1D"
    },
    specialityText1: {
        padding: 3,
        fontSize: 12,
        fontWeight: "600",
        color: "#CCC"
    },
    specialityText2: {
        padding: 3,
        fontSize: 16.5,
        alignSelf: "flex-start",
        marginLeft: 11,
        fontWeight: "bold",
        color: "#CCC"
    },
    //Cards
    card: {
        gap: 10,
        height: 600,
        width: "100%",
        padding: 20,
        flexDirection: "row",
        justifyContent: "space-around",
    },
    cardItem: {
        width: "45%"
    },
    cardItemImage: {
        width: 160,
        height: 120,
    },
    image: {
        width: "100%",
        height: 160,
        borderRadius: 10,
        alignItems: "center",
        position: "relative"
    },
    cardItemStar: {
        top: 7,
        gap: 5,
        left: 7,
        width: 60,
        padding: 6,
        color: "#FFF",
        borderRadius: 10,
        flexDirection: "row",
        position: "absolute",
        alignContent: "center",
        justifyContent: "center",
        backgroundColor: "#5511DD"
    },
    itemStar: {
        paddingTop: 1.5,
        fontSize: 14.8,
        color: "white"
    },
    cardItemDescription: {
        marginTop: 45,
    },
    cardItemTitulo: {
        fontSize: 18,
        color: "#CCC"
    },
    cardItemEndereco: {
        fontSize: 12,
        color: "#B0B0B0"
    },
    cardBtn: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
        marginTop: 10,
        backgroundColor: "#1D1D1D"
    },
    cardBtnText: {
        color: "#CCC",
        textAlign: "center"
    }
});