-- =============================================================================
-- UniFECAF Flix - Script do banco de dados
-- Cria o banco, a tabela de filmes e insere o acervo inicial.
-- Pode ser executado mais de uma vez: ele recria tudo do zero.
-- =============================================================================

DROP DATABASE IF EXISTS db_unifecaf_flix;
CREATE DATABASE db_unifecaf_flix
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_0900_ai_ci;

USE db_unifecaf_flix;

CREATE TABLE tbl_filme (
  id              INT           NOT NULL AUTO_INCREMENT,
  nome            VARCHAR(100)  NOT NULL,
  sinopse         TEXT          NOT NULL,
  duracao         TIME          NOT NULL,
  data_lancamento DATE          NOT NULL,
  foto_capa       VARCHAR(200)  NULL,
  valor_unitario  DECIMAL(5,2)  NULL,
  PRIMARY KEY (id)
);

INSERT INTO tbl_filme (nome, sinopse, duracao, data_lancamento, foto_capa, valor_unitario) VALUES
('Cidade de Deus',
 'Buscapé cresce em uma favela do Rio de Janeiro e encontra na fotografia uma saída para a violência que domina o lugar.',
 '02:10:00', '2002-08-30', 'https://placehold.co/300x450?text=Cidade+de+Deus', 19.90),

('Central do Brasil',
 'Uma ex-professora que escreve cartas para analfabetos acaba ajudando um menino a procurar o pai no interior do Nordeste.',
 '01:53:00', '1998-04-03', 'https://placehold.co/300x450?text=Central+do+Brasil', 14.90),

('Tropa de Elite',
 'O capitão Nascimento precisa encontrar um substituto enquanto comanda operações do BOPE nas favelas do Rio.',
 '01:55:00', '2007-10-05', 'https://placehold.co/300x450?text=Tropa+de+Elite', 19.90),

('O Auto da Compadecida',
 'João Grilo e Chicó aplicam golpes pelo sertão nordestino até enfrentarem um julgamento celestial.',
 '01:44:00', '2000-09-10', 'https://placehold.co/300x450?text=O+Auto+da+Compadecida', 12.90),

('Ainda Estou Aqui',
 'Eunice Paiva reconstrói a vida da família após o desaparecimento do marido durante a ditadura militar.',
 '02:17:00', '2024-11-07', 'https://placehold.co/300x450?text=Ainda+Estou+Aqui', 29.90),

('Bacurau',
 'Os moradores de um pequeno povoado do sertão percebem que a cidade sumiu do mapa e passam a ser alvo de estranhos.',
 '02:11:00', '2019-08-29', 'https://placehold.co/300x450?text=Bacurau', 24.90),

('Que Horas Ela Volta?',
 'A rotina de uma empregada doméstica em São Paulo muda quando a filha chega do Pernambuco para prestar vestibular.',
 '01:54:00', '2015-08-27', 'https://placehold.co/300x450?text=Que+Horas+Ela+Volta?', 17.90),

('Lisbela e o Prisioneiro',
 'Uma jovem apaixonada por cinema se envolve com um malandro conquistador em uma cidade do interior.',
 '01:46:00', '2003-08-22', 'https://placehold.co/300x450?text=Lisbela+e+o+Prisioneiro', 12.90),

('O Pagador de Promessas',
 'Zé do Burro carrega uma cruz até Salvador para cumprir uma promessa, mas o padre se recusa a deixá-lo entrar na igreja.',
 '01:38:00', '1962-08-15', 'https://placehold.co/300x450?text=O+Pagador+de+Promessas', 9.90),

('Carandiru',
 'Um médico que trabalha na Casa de Detenção de São Paulo ouve as histórias dos presos até o massacre de 1992.',
 '02:26:00', '2003-04-11', 'https://placehold.co/300x450?text=Carandiru', 14.90);

-- Conferência
SELECT * FROM tbl_filme;
