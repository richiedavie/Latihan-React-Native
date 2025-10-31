
import { StyleSheet, View, Text, TextInput, Button, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
     <Text>
      Masukan teks
     </Text>

     <Image
     source= {{uri: "https://smkmetland.net/ppdb/wp-content/uploads/2022/11/cropped-cropped-cropped-LOGO-SMK-METLAND2-copy-1024x1024-4.png"}}
     style= {styles.Image}
     />

     <TextInput
     placeholder='Hola'
     style= {styles.TextInput}
     />

     <Button title= "masukan teks" onPress={() => alert("agus cukurukuk")}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
   
  TextInput: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    width: 300,
   borderColor: '#000000',
  },

  Image: {
    width: 120,
    height: 120, 


  },
});
