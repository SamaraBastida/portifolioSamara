'use client';

import { useState } from 'react';

export default function Exercises() {
  const [activeExerciseId, setActiveExerciseId] = useState<number | null>(null);

  const exercises = [
    {
      id: 1,
      title: 'Exercício 1 - Soma de dois números inteiros',
      status: 'Concluído',
      description: 'Função que soma dois números inteiros e exibe o resultado.',
      solution: `package main

import "fmt"

func soma(a, b int) int {
	return a + b
}

func main() {
	var num1, num2 int

	fmt.Print("Digite o primeiro número: ")
	fmt.Scan(&num1)

	fmt.Print("Digite o segundo número: ")
	fmt.Scan(&num2)

	resultado := soma(num1, num2)

	fmt.Printf("%d + %d = %d\\n", num1, num2, resultado)
}`,
      output: `$ go run soma.go
Digite o primeiro número: 3
Digite o segundo número: 5
3 + 5 = 8`,
    },
    {
      id: 2,
      title: 'Exercício 2 - Divisão de dois números inteiros',
      status: 'Concluído',
      description: 'Função que divide dois números inteiros.',
      solution: `package main

import "fmt"

func divisao(a, b int) int {
	return a / b
}

func main() {
	var num1, num2 int

	fmt.Print("Digite o primeiro número: ")
	fmt.Scan(&num1)

	fmt.Print("Digite o segundo número: ")
	fmt.Scan(&num2)

	resultado := divisao(num1, num2)

	fmt.Printf("%d / %d = %d\\n", num1, num2, resultado)
}`,
      output: `$ go run divisao.go
Digite o primeiro número: 10
Digite o segundo número: 2
10 / 2 = 5`,
    },
    {
      id: 3,
      title: 'Exercício 3 - Antecessor e sucessor de um número',
      status: 'Concluído',
      description: 'Calcula o antecessor e sucessor de um número.',
      solution: `package main

import "fmt"

func antecessor(a int) int {
	return a - 1
}

func sucessor(a int) int {
	return a + 1
}

func main() {
	var num int

	fmt.Print("Digite um número: ")
	fmt.Scan(&num)
	fmt.Printf("O antecessor de %d é %d\\n", num, antecessor(num))
	fmt.Printf("O sucessor de %d é %d\\n", num, sucessor(num))
}`,
      output: `$ go run antecessor_sucessor.go
Digite um número: 7
O antecessor de 7 é 6
O sucessor de 7 é 8`,
    },

    {
      id: 4,
      title: 'Exercício 4 - Verificar se um número é par, positivo ou negativo',
      status: 'Concluído',
      description: 'Classifica um número como par/ímpar e positivo/negativo.',
      solution: `package main

import "fmt"

func ehPar(num int) bool {
	return num%2 == 0
}

func classificarNumero(num int) string {
	if num > 0 {
		return "positivo"
	} else if num < 0 {
		return "negativo"
	} else {
		return "zero"
	}
}

func main() {
	var numero int

	fmt.Print("Digite um número: ")
	fmt.Scan(&numero)

	if ehPar(numero) {
		fmt.Printf("O número %d é PAR\\n", numero)
	} else {
		fmt.Printf("O número %d é ÍMPAR\\n", numero)
	}

	classificacao := classificarNumero(numero)
	fmt.Printf("O número %d é %s\\n", numero, classificacao)
}`,
      output: `$ go run par_impar_positivo_negativo.go
Digite um número: 4
O número 4 é PAR
O número 4 é positivo`,
    },
    {
      id: 5,
      title: 'Exercício 5 - Verificar se um número é primo',
      status: 'Concluído',
      description: 'Determina se um número é primo.',
      solution: `package main

import "fmt"

func ehPrimo(num int) bool {
	if num <= 1 {
		return false
	}
	if num == 2 {
		return true
	}
	if num%2 == 0 {
		return false
	}
	for i := 3; i*i <= num; i += 2 {
		if num%i == 0 {
			return false
		}
	}
	return true
}

func main() {
	var numero int

	fmt.Print("Digite um número: ")
	fmt.Scan(&numero)

	if ehPrimo(numero) {
		fmt.Printf("%d é primo\\n", numero)
	} else {
		fmt.Printf("%d não é primo\\n", numero)
	}
}`,
      output: `$ go run primo.go
Digite um número: 11
11 é primo`,
    },
    {
      id: 6,
      title: 'Exercício 6 - Ordenação de sequência numérica',
      status: 'Concluído',
      description: 'Ordena uma sequência de números inteiros.',
      solution: `package main

import (
	"fmt"
	"sort"
)

func main() {
	var x int
	nums := make([]int, 0)

	fmt.Println("Digite números inteiros para ordenar. Digite 0 para terminar (0 não será incluído).")
	for i := 1; ; i++ {
		fmt.Printf("Digite o %dº número: ", i)
		if _, err := fmt.Scan(&x); err != nil {
			fmt.Println("Entrada inválida. Encerrando.")
			return
		}
		if x == 0 {
			break
		}
		nums = append(nums, x)
	}

	if len(nums) == 0 {
		fmt.Println("Nenhum número para ordenar.")
		return
	}

	sort.Ints(nums)

	fmt.Println("Sequência ordenada:")
	for _, v := range nums {
		fmt.Printf("%d ", v)
	}
	fmt.Println()
}`,
      output: `$ go run ordenacao.go
Digite números inteiros para ordenar. Digite 0 para terminar (0 não será incluído).
Digite o 1º número: 5
Digite o 2º número: 3
Digite o 3º número: 8
Digite o 4º número: 0
Sequência ordenada:
3 5 8 `,
    },
    {
      id: 7,
      title: 'Exercício 7 - Ordenação de caracteres em ordem ascendente',
      status: 'Concluído',
      description: 'Ordena os caracteres de uma string em ordem ascendente.',
      solution: `package main

import (
	"bufio"
	"fmt"
	"os"
	"sort"
	"strings"
)

func main() {
	fmt.Println("Digite uma linha de caracteres:")

	reader := bufio.NewReader(os.Stdin)
	input, err := reader.ReadString('\\n')
	if err != nil && len(input) == 0 {
		return
	}

	input = strings.TrimRight(input, "\\r\\n")

	runes := []rune(input)

	sort.Slice(runes, func(i, j int) bool { return runes[i] < runes[j] })

	parts := make([]string, len(runes))
	for i, r := range runes {
		parts[i] = string(r)
	}

	fmt.Println("Caracteres ordenados:", strings.Join(parts, " "))
}`,
      output: `$ go run ordenacao_caracteres.go
Digite uma linha de caracteres:
golang
Caracteres ordenados: a g g l n o`,
    },
    {
      id: 8,
      title: 'Exercício 8 - Árvore de decisão binária',
      status: 'Concluído',
      description: 'Sistema de decisão usando árvore binária de decisão.',
      solution: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

type Node struct {
	Question string
	Yes      *Node
	No       *Node
	Result   string
}

func (n *Node) DecideInteractive(reader *bufio.Reader) string {
	if n.Result != "" {
		return n.Result
	}

	fmt.Printf("%s (sim/nao): ", n.Question)
	resposta, _ := reader.ReadString('\\n')
	resposta = strings.TrimSpace(strings.ToLower(resposta))

	if resposta == "sim" || resposta == "s" || resposta == "y" || resposta == "yes" {
		return n.Yes.DecideInteractive(reader)
	} else if resposta == "nao" || resposta == "n" || resposta == "no" {
		return n.No.DecideInteractive(reader)
	} else {
		fmt.Println("❗ Resposta inválida, digite 'sim' ou 'nao'.")
		return n.DecideInteractive(reader)
	}
}

func main() {
	reader := bufio.NewReader(os.Stdin)

	stayHome := &Node{Result: "Ficar em casa"}
	goOut := &Node{Result: "Sair"}

	isHot := &Node{
		Question: "Está quente?",
		Yes:      stayHome,
		No:       goOut,
	}

	isRaining := &Node{
		Question: "Está chovendo?",
		Yes:      stayHome,
		No:       isHot,
	}

	fmt.Println("Sistema de decisão:")
	decisao := isRaining.DecideInteractive(reader)
	fmt.Println("\\nDecisão final:", decisao)
}`,
      output: `$ go run arvore_decisao.go
Sistema de decisão:
Está chovendo? (sim/nao): nao
Está quente? (sim/nao): sim

Decisão final: Ficar em casa`,
    },
    {
      id: 9,
      title: 'Exercício 9 - Valor e endereço de uma variável',
      status: 'Concluído',
      description: 'Demonstra o valor e endereço de memória de uma variável.',
      solution: `package main

import "fmt"

func main() {
	var x int
	fmt.Print("Digite um número inteiro: ")
	if _, err := fmt.Scan(&x); err != nil {
		fmt.Println("Erro na leitura:", err)
		return
	}

	fmt.Println("Valor de x:", x)
	fmt.Printf("Endereço de x: %p\\n", &x)
}`,
      output: `$ go run valor_endereco.go
Digite um número inteiro: 42
Valor de x: 42
Endereço de x: 0xc0000140b8`,
    },
    {
      id: 10,
      title: 'Exercício 10 - Torre de Hanói com 3 discos',
      status: 'Concluído',
      description: 'Solução recursiva para o problema da Torre de Hanói.',
      solution: `package main

import (
	"fmt"
	"strings"
)

func hanoi(n int, origem, destino, auxiliar rune, pegs map[rune][]int) {
	if n <= 0 {
		return
	}
	if n == 1 {
		disk := pegs[origem][len(pegs[origem])-1]
		pegs[origem] = pegs[origem][:len(pegs[origem])-1]
		pegs[destino] = append(pegs[destino], disk)
		fmt.Printf("Mover disco %d de %c para %c\\n", disk, origem, destino)
		return
	}
	hanoi(n-1, origem, auxiliar, destino, pegs)
	hanoi(1, origem, destino, auxiliar, pegs)
	hanoi(n-1, auxiliar, destino, origem, pegs)
}

func formatPeg(p []int) string {
	if len(p) == 0 {
		return "[]"
	}
	parts := make([]string, len(p))
	for i := len(p) - 1; i >= 0; i-- {
		parts[len(p)-1-i] = fmt.Sprintf("%d", p[i])
	}
	return "[" + strings.Join(parts, " ") + "]"
}

func main() {
	n := 3
	pegs := map[rune][]int{
		'A': make([]int, 0, n),
		'B': make([]int, 0, n),
		'C': make([]int, 0, n),
	}
	for d := n; d >= 1; d-- {
		pegs['A'] = append(pegs['A'], d)
	}

	fmt.Printf("Ordem inicial: A:%s B:%s C:%s\\n", formatPeg(pegs['A']), formatPeg(pegs['B']), formatPeg(pegs['C']))

	hanoi(n, 'A', 'C', 'B', pegs)
}`,
      output: `$ go run hanoi.go
Ordem inicial: A:[3 2 1] B:[] C:[]
Mover disco 1 de A para C
Mover disco 2 de A para B
Mover disco 1 de C para B
Mover disco 3 de A para C
Mover disco 1 de B para A
Mover disco 2 de B para C
Mover disco 1 de A para C`,
    },
    {
      id: 11,
      title: 'Exercício 11 - Dia da semana da data de nascimento',
      status: 'Concluído',
      description: 'Solução dia da semana da data de nascimento.',
      solution: `package main

import (
	"fmt"
	"time"
)

func diaSemana(data string) (string, error) {
	layouts := []string{"02/01/2006", "2006-01-02", "2/1/2006", time.RFC3339}
	var t time.Time
	var err error
	for _, l := range layouts {
		t, err = time.Parse(l, data)
		if err == nil {
			return t.Weekday().String(), nil
		}
	}
	return "", fmt.Errorf("formato de data inválido")
}

func main() {
	var s string
	fmt.Print("Digite a data de nascimento (DD/MM/AAAA): ")
	fmt.Scan(&s)
	dia, err := diaSemana(s)
	if err != nil {
		fmt.Println(err)
		return
	}
	fmt.Println(dia)
}`,
      output: `$ go run dia_semana.go
Digite a data de nascimento (DD/MM/AAAA): 01/01/2000
Saturday`,
    },
    {
      id: 12,
      title: 'Exercício 12 - Igualdade entre dois números',
      status: 'Concluído',
      description: 'Solução dia da igualdade entre dois numeros.',
      solution: `package main

import "fmt"

func igual(a, b int) bool { return a == b }

func main() {
	var a, b int
	fmt.Print("Digite dois números: ")
	fmt.Scan(&a, &b)
	fmt.Println(igual(a, b))
}`,
      output: `$ go run igual.go
Digite dois números: 5 5
true`,
    },
    {
      id: 13,
      title: 'Exercício 13 - Moda de uma sequência numérica',
      status: 'Concluído',
      description: 'Solução da moda de uma sequência numérica.',
      solution: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func moda(nums []int) int {
	freq := make(map[int]int)
	best, bestCount := nums[0], 0
	for _, n := range nums {
		freq[n]++
		if freq[n] > bestCount {
			best = n
			bestCount = freq[n]
		}
	}
	return best
}

func main() {
	reader := bufio.NewReader(os.Stdin)
	fmt.Print("Digite números separados por espaço: ")
	line, _ := reader.ReadString('\n')
	parts := strings.Fields(line)
	nums := make([]int, 0, len(parts))
	for _, p := range parts {
		if v, err := strconv.Atoi(p); err == nil {
			nums = append(nums, v)
		}
	}
	if len(nums) == 0 {
		fmt.Println(0)
		return
	}
	fmt.Println(moda(nums))
}`,
      output: `$ go run moda.go
Digite números separados por espaço: 1 2 2 3 4
2`,
    },
    {
      id: 14,
      title: 'Exercício 14 - Verificar palíndromo',
      status: 'Concluído',
      description: 'Solução para verificar se uma string é um palíndromo.',
      solution: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
	"unicode"
)

func palindromo(s string) bool {
	rs := make([]rune, 0, len(s))
	for _, r := range strings.ToLower(s) {
		if unicode.IsLetter(r) || unicode.IsNumber(r) {
			rs = append(rs, r)
		}
	}
	i, j := 0, len(rs)-1
	for i < j {
		if rs[i] != rs[j] {
			return false
		}
		i++
		j--
	}
	return true
}

func main() {
	reader := bufio.NewReader(os.Stdin)
	fmt.Print("Digite uma sequência: ")
	s, _ := reader.ReadString('\n')
	s = strings.TrimSpace(s)
	fmt.Println(palindromo(s))
}`,
      output: `$ go run palindromo.go
Digite uma sequência: arara
true`,
    },
    {
      id: 15,
      title: 'Exercício 15 - Área de um retângulo',
      status: 'Concluído',
      description: 'Solução para calcular a área de um retângulo.',
      solution: `package main

import "fmt"

func area(base, altura float64) float64 { return base * altura }

func main() {
	var b, h float64
	fmt.Print("Base: ")
	fmt.Scan(&b)
	fmt.Print("Altura: ")
	fmt.Scan(&h)
	fmt.Println(area(b, h))
}`,
      output: `$ go run area.go
Base: 5
Altura: 3
15`,
    },
    {
      id: 16,
      title: 'Exercício 16 - Conversão entre unidades de temperatura',
      status: 'Concluído',
      description: 'Solução para conversão entre unidades de temperatura.',
      solution: `package main

import "fmt"

func cToF(c float64) float64 { return c*9/5 + 32 }
func fToC(f float64) float64 { return (f - 32) * 5 / 9 }

func main() {
	var t float64
	var u string
	fmt.Print("Digite valor e unidade (C/F): ")
	fmt.Scan(&t, &u)
	if u == "C" || u == "c" {
		fmt.Println(cToF(t))
		return
	}
	if u == "F" || u == "f" {
		fmt.Println(fToC(t))
		return
	}
	fmt.Println("Unidade inválida")
}`,
      output: `$ go run conversao_temperatura.go
Digite valor e unidade (C/F): 100 C
212`,
    },
    {
      id: 17,
      title: 'Exercício 17 - Jogo da adivinhação',
      status: 'Concluído',
      description: 'Solução para o jogo da adivinhação.',
      solution: `package main

import (
	"fmt"
	"math/rand"
	"time"
)

func main() {
	rand.Seed(time.Now().UnixNano())
	target := rand.Intn(100) + 1
	var guess int
	for {
		fmt.Print("Adivinhe (1-100): ")
		fmt.Scan(&guess)
		if guess < target {
			fmt.Println("Maior")
		} else if guess > target {
			fmt.Println("Menor")
		} else {
			fmt.Println("Acertou")
			break
		}
	}
}`,
      output: `$ go run adivinhacao.go
Adivinhe (1-100): 50
Maior
Adivinhe (1-100): 75
Menor
Adivinhe (1-100): 62
Acertou`,
    },
    {
      id: 18,
      title: 'Exercício 18 - Gerar arquivo JPG a partir de matrizes RGB',
      status: 'Concluído',
      description: 'Solução para gerar arquivo JPG a partir de matrizes RGB.',
      solution: `package main

import (
	"encoding/binary"
	"fmt"
	"image"
	"image/color"
	"image/jpeg"
	"os"
)

func main() {
	var w, h int
	fmt.Print("Largura altura: ")
	fmt.Scan(&w, &h)
	total := w * h
	r := make([]uint8, total)
	g := make([]uint8, total)
	b := make([]uint8, total)
	fmt.Printf("Digite %d bytes para R, G e B (decimal, separados por espaço ou newline):\n", total)
	for i := 0; i < total; i++ {
		var v int
		fmt.Scan(&v)
		r[i] = uint8(v)
	}
	for i := 0; i < total; i++ {
		var v int
		fmt.Scan(&v)
		g[i] = uint8(v)
	}
	for i := 0; i < total; i++ {
		var v int
		fmt.Scan(&v)
		b[i] = uint8(v)
	}
	img := image.NewRGBA(image.Rect(0, 0, w, h))
	idx := 0
	for y := 0; y < h; y++ {
		for x := 0; x < w; x++ {
			img.Set(x, y, color.RGBA{r[idx], g[idx], b[idx], 255})
			idx++
		}
	}
	f, err := os.Create("out.jpg")
	if err != nil {
		fmt.Println(err)
		return
	}
	defer f.Close()
	var opt jpeg.Options
	opt.Quality = 80
	_ = binary.Write(f, binary.LittleEndian, []byte{})
	jpeg.Encode(f, img, &opt)
	fmt.Println("out.jpg gerado")
}`,
      output: `Largura altura: 2 2
Digite 4 bytes para R, G e B (decimal, separados por espaço ou newline):
255 0 0 255
0 255 0 255
0 0 255 255
out.jpg gerado`,
    },
    {
      id: 19,
      title: 'Exercício 19 - Contar vogais e consoantes',
      status: 'Concluído',
      description: 'Solução para contar vogais e consoantes em um texto.',
      solution: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
	"unicode"
)

func conta(s string) (int, int) {
	vogais := "aeiou"
	v, c := 0, 0
	for _, r := range strings.ToLower(s) {
		if !unicode.IsLetter(r) {
			continue
		}
		if strings.ContainsRune(vogais, r) {
			v++
		} else {
			c++
		}
	}
	return v, c
}

func main() {
	reader := bufio.NewReader(os.Stdin)
	fmt.Print("Digite texto: ")
	s, _ := reader.ReadString('\n')
	v, c := conta(s)
	fmt.Println(v, "vogais e", c, "consoantes")
}`,
      output: `$ go run conta.go
Digite texto: Hello World
3 vogais e 7 consoantes`,
    },
    {
      id: 20,
      title: 'Exercício 20 - Encontrar ocorrências de palavras',
      status: 'Concluído',
      description: 'Solução para contar ocorrências de palavras em um texto.',
      solution: `package main

import (
	"bufio"
	"fmt"
	"os"
	"regexp"
	"strings"
)

func ocorrencias(text, pattern string) int {
	re := regexp.MustCompile("(?i)" + regexp.QuoteMeta(pattern))
	return len(re.FindAllStringIndex(text, -1))
}

func main() {
	reader := bufio.NewReader(os.Stdin)
	fmt.Print("Digite o texto: ")
	txt, _ := reader.ReadString('\n')
	fmt.Print("Digite a palavra/padrão: ")
	pat, _ := reader.ReadString('\n')
	txt = strings.TrimSpace(txt)
	pat = strings.TrimSpace(pat)
	fmt.Println(ocorrencias(txt, pat))
}`,
      output: `$ go run ocorrencias.go
Digite o texto: Hello World hello
Digite a palavra/padrão: hello
2`,
    },
    {
      id: 21,
      title: 'Exercício 21 - Fatorial de um número',
      status: 'Concluído',
      description: 'Calcula o fatorial de um número.',
      solution: `package main

import "fmt"

func fatorial(n int) int {
	if n <= 1 {
		return 1
	}
	r := 1
	for i := 2; i <= n; i++ {
		r *= i
	}
	return r
}

func main() {
	var n int
	fmt.Print("Digite n: ")
	fmt.Scan(&n)
	fmt.Println(fatorial(n))
}`,
      output: `$ go run fatorial.go
Digite n: 5
120`,
    },
    {
      id: 22,
      title: 'Exercício 22 - Hello World',
      status: 'Concluído',
      description: 'Primeiro programa em Go - Hello World.',
      solution: `package main

import "fmt"

func main() {
	fmt.Println("Hello, World!")
}`,
      output: `$ go run hello_world.go
Hello, World!`,
    },
    {
      id: 23,
      title: 'Exercício 23 - Cálculo de IMC',
      status: 'Concluído',
      description: 'Calcula o IMC de uma pessoa.',
      solution: `package main

import "fmt"

func imc(peso, altura float64) float64 { return peso / (altura * altura) }

func classificaIMC(imc float64) string {
	switch {
	case imc < 18.5:
		return "Abaixo do peso"
	case imc < 25.0:
		return "Peso normal"
	case imc < 30.0:
		return "Sobrepeso"
	case imc < 35.0:
		return "Obesidade grau I"
	case imc < 40.0:
		return "Obesidade grau II"
	default:
		return "Obesidade grau III"
	}
}

func main() {
	var peso, altura float64
	fmt.Print("Peso (kg): ")
	fmt.Scan(&peso)
	fmt.Print("Altura (m): ")
	fmt.Scan(&altura)
	if peso <= 0 || altura <= 0 {
		fmt.Println("Peso e altura devem ser maiores que zero")
		return
	}
	// se altura provavelmente foi informada em centímetros (ex: 181), converte para metros
	if altura > 10 {
		altura = altura / 100.0
	}
	val := imc(peso, altura)
	fmt.Printf("IMC: %.2f - %s\n", val, classificaIMC(val))
}`,
      output: `$ go run imc.go
Peso (kg): 70
Altura (m): 1.75
IMC: 22.86 - Peso normal`,
    },
    {
      id: 24,
      title: 'Exercício 24 - Mínimo Múltiplo Comum',
      status: 'Concluído',
      description: 'Calcula o mínimo múltiplo comum de dois números.',
      solution: `package main

import "fmt"

func gcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}

func lcm(a, b int) int { return a / gcd(a, b) * b }

func main() {
	var a, b int
	fmt.Print("Digite dois números: ")
	fmt.Scan(&a, &b)
	fmt.Println(lcm(a, b))
}`,
      output: `$ go run mcm.go
Digite dois números: 12 18
36`,
    },
    {
      id: 25,
      title: 'Exercício 25 - Média de números',
      status: 'Concluído',
      description: 'Calcula a média de uma lista de números.',
      solution: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func media(nums []float64) float64 {
	s := 0.0
	for _, v := range nums {
		s += v
	}
	return s / float64(len(nums))
}

func main() {
	reader := bufio.NewReader(os.Stdin)
	fmt.Print("Digite números separados por espaço: ")
	line, _ := reader.ReadString('\n')
	parts := strings.Fields(line)
	nums := make([]float64, 0, len(parts))
	for _, p := range parts {
		if v, err := strconv.ParseFloat(p, 64); err == nil {
			nums = append(nums, v)
		}
	}
	if len(nums) == 0 {
		fmt.Println(0)
		return
	}
	fmt.Println(media(nums))
}`,
      output: `$ go run media.go
Digite números separados por espaço: 1 2 3 4 5
3`,
    },
  ];

  const statusColor = {
    Concluído: 'bg-primary/10 text-primary',
    'Em Progresso': 'bg-accent/10 text-accent',
  };

  return (
    <section className="min-h-screen py-0 px-4 bg-background relative">
      <div className="max-w-7xl mx-auto flex gap-8">
        <aside
          className="hidden lg:block w-64 sticky top-20 h-[80vh] overflow-y-auto border-r border-border pr-4"
          style={{ top: '7rem' }}
        >
          <h3 className="text-lg font-semibold mb-6 text-primary">Navegação</h3>
          <nav className="space-y-2">
            {exercises.map(ex => (
              <a
                key={ex.id}
                href={`#exercicio-${ex.id}`}
                onClick={() => setActiveExerciseId(ex.id)}
                className={`block px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                  activeExerciseId === ex.id
                    ? 'bg-primary/20 text-primary font-semibold border-l-2 border-primary'
                    : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
                }`}
              >
                {ex.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:hidden mb-8 w-full">
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-2 whitespace-nowrap">
              {exercises.map(ex => (
                <a
                  key={ex.id}
                  href={`#exercicio-${ex.id}`}
                  onClick={() => setActiveExerciseId(ex.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex-shrink-0 ${
                    activeExerciseId === ex.id
                      ? 'bg-primary text-background'
                      : 'bg-secondary/50 text-foreground hover:bg-primary/20'
                  }`}
                >
                  {ex.id}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-8" style={{ paddingTop: '2rem' }}>
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Resolução de Exercícios
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Exercícios de Go que resolvi durante meus estudos
            </p>
          </div>

          <div className="space-y-6">
            {exercises.map(exercise => (
              <div
                id={`exercicio-${exercise.id}`}
                key={exercise.id}
                className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <h3 className="text-xl font-bold">{exercise.title}</h3>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap ${
                      statusColor[exercise.status as keyof typeof statusColor]
                    }`}
                  >
                    {exercise.status}
                  </span>
                </div>
                <p className="text-muted-foreground mb-4">
                  {exercise.description}
                </p>

                <div className="bg-secondary/40 border border-primary/20 rounded-lg p-4 overflow-x-auto">
                  <pre className="text-sm text-foreground/80 font-mono leading-relaxed whitespace-pre-wrap">
                    <code>{exercise.solution}</code>
                  </pre>
                </div>

                <p className="text-muted-foreground mb-4 mt-4">
                  Resolução dos exercicios - saída da execução:
                </p>
                {exercise.output && (
                  <div className="mt-4 bg-black/70 text-white border border-primary/30 rounded-lg p-4 overflow-x-auto">
                    <pre className="text-sm font-mono leading-relaxed whitespace-pre-wrap">
                      <code>{exercise.output}</code>
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
