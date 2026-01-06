import { Stack } from "expo-router";
import React from "react";

const ProductLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Produtos" }} />
      <Stack.Screen
        name="form"
        options={({ route }) => {
          // Verifica se tem ID nos parâmetros para decidir o título
          const params = route.params as { id?: string } | undefined;
          const id = params?.id;
          return {
            title: id ? "Editar Produto" : "Novo Produto",
          };
        }}
      />
    </Stack>
  );
};

export default ProductLayout;