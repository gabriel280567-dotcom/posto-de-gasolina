import React, { useState } from "react";
import {View,  Text,  TextInput,  StyleSheet,  Image,  TouchableOpacity,  StatusBar,} from "react-native";
function AppButton({ title, onPress, disabled }) {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.buttonDisabled]}
      onPress={onPress}
      activeOpacity={0.85}
      disabled={disabled}
    >
      <Text style={[styles.buttonText, disabled && styles.buttonTextDisabled]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

function ResultCard({ resultado, percentual }) {
  const isEtanol = resultado === "ETANOL";
  return (
    <View style={[styles.card, isEtanol ? styles.cardEtanol : styles.cardGasolina]}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardLabel}>MELHOR OPÇÃO</Text>
        <View style={[styles.badge, isEtanol ? styles.badgeEtanol : styles.badgeGasolina]}>
          <Text style={styles.badgeText}>{resultado}</Text>
        </View>
      </View>
      <Text style={styles.resultText}>
        O etanol está custando{" "}
        <Text style={styles.resultHighlight}>{percentual}%</Text>{" "}
        da gasolina.{"\n"}
        {isEtanol
          ? "Compensa abastecer com etanol."
          : "Compensa abastecer com gasolina."}
      </Text>
    </View>
  );
}

export default function App() {
  const [etanol, setEtanol] = useState("");
  const [gasolina, setGasolina] = useState("");
  const [resultado, setResultado] = useState("");
  const [percentual, setPercentual] = useState("");

  function verificarVantagem() {
    const valorEtanol = parseFloat(etanol.replace(",", "."));
    const valorGasolina = parseFloat(gasolina.replace(",", "."));

    // Validação para valores numéricos
    if (isNaN(valorEtanol) || isNaN(valorGasolina)) {
      alert("Digite valores numéricos válidos!");
      return;
    }

    if (!valorEtanol || !valorGasolina) {
      alert("Digite os dois valores!");
      return;
    }

    if (valorEtanol <= 0 || valorGasolina <= 0) {
      alert("Os valores devem ser maiores que zero!");
      return;
    }

    const calculo = valorEtanol / valorGasolina;
    const porcentagem = (calculo * 100).toFixed(1);
    setPercentual(porcentagem);

    if (calculo < 0.7) {
      setResultado("ETANOL");
    } else {
      setResultado("GASOLINA");
    }
  }

  function limpar() {
    setEtanol("");
    setGasolina("");
    setResultado("");
    setPercentual("");
  }

  const isFormValid = etanol.trim() !== "" && gasolina.trim() !== "";

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1565C0" />

      <View style={styles.header}>
        <Text style={styles.title}>ÁLCOOL OU GASOLINA</Text>
        <Text style={styles.subtitle}>Descubra qual vale mais a pena</Text>
      </View>

      <Image
        source={require("./assets/posto_de_gasolina.jfif")}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.form}>
        <Text style={styles.label}>Preço do Etanol (R$)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 3.49"
          placeholderTextColor="#aaa"
          keyboardType="decimal-pad"
          value={etanol}
          onChangeText={setEtanol}
          testID="etanolInput"
          accessibilityLabel="Campo para inserir preço do etanol"
        />

        <Text style={styles.label}>Preço da Gasolina (R$)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 5.59"
          placeholderTextColor="#aaa"
          keyboardType="decimal-pad"
          value={gasolina}
          onChangeText={setGasolina}
          testID="gasolinaInput"
          accessibilityLabel="Campo para inserir preço da gasolina"
        />

        <AppButton
          title="VERIFICAR VANTAGEM"
          onPress={verificarVantagem}
          disabled={!isFormValid}
        />

        {resultado !== "" && (
          <>
            <ResultCard resultado={resultado} percentual={percentual} />
            <TouchableOpacity onPress={limpar} style={styles.clearButton}>
              <Text style={styles.clearText}>Limpar</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8",
  },
  header: {
    backgroundColor: "#1E88E5",
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 13,
    color: "#BBDEFB",
    marginTop: 4,
    letterSpacing: 1,
  },
  image: {
    width: "100%",
    height: 180,
  },
  form: {
    flex: 1,
    padding: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#37474F",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#CFD8DC",
    borderRadius: 12,
    padding: 14,
    fontSize: 18,
    marginBottom: 16,
    color: "#222",
  },
  button: {
    backgroundColor: "#1E88E5",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
    elevation: 2,
  },
  buttonDisabled: {
    backgroundColor: "#90CAF9",
    elevation: 0,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  buttonTextDisabled: {
    opacity: 0.7,
  },
  card: {
    padding: 18,
    borderRadius: 14,
    borderWidth: 1.5,
    marginBottom: 12,
  },
  cardEtanol: {
    backgroundColor: "#E8F5E9",
    borderColor: "#66BB6A",
  },
  cardGasolina: {
    backgroundColor: "#FFF3E0",
    borderColor: "#FFA726",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 10,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#90A4AE",
    letterSpacing: 1.5,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeEtanol: {
    backgroundColor: "#388E3C",
  },
  badgeGasolina: {
    backgroundColor: "#E65100",
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  resultText: {
    fontSize: 15,
    color: "#546E7A",
    lineHeight: 22,
  },
  resultHighlight: {
    fontWeight: "bold",
    color: "#1E88E5",
    fontSize: 16,
  },
  clearButton: {
    alignItems: "center",
    paddingVertical: 8,
  },
  clearText: {
    fontSize: 14,
    color: "#90A4AE",
    textDecorationLine: "underline",
  },
});