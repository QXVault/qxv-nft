const MOCK_NFTS = [
  { id: 1, name: "Quantum Sunset #1", creator: "@alex", price: "100 QXV", royalty: "5%", proof: "0xabc...111" },
  { id: 2, name: "Entangled #42", creator: "@bob", price: "250 QXV", royalty: "10%", proof: "0xabc...222" },
  { id: 3, name: "Vault #7", creator: "@carol", price: "500 QXV", royalty: "7%", proof: "0xabc...333" },
];

export default function Home() {
  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>QXV NFT Marketplace</h1>
      <p>Quantum X Vault — QC-721 with STARK provenance (Stage 0 mock data)</p>
      <table style={{ borderCollapse: "collapse", marginTop: 20 }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>#</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Name</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Creator</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Price</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Royalty</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>STARK proof</th>
          </tr>
        </thead>
        <tbody>
          {MOCK_NFTS.map((n) => (
            <tr key={n.id}>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.id}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.name}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.creator}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.price}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.royalty}</td>
              <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.proof}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: 20 }}>
        Stage 0: mock data. Stage 2: RPC integration, mint, buy, auctions, quantum NFTs.
      </p>
    </main>
  );
}
