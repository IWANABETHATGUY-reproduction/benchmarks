import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2710 } from '../c27/c2710';
import { Component2711 } from '../c27/c2711';
import { Component2712 } from '../c27/c2712';

interface Item903<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode903 { Compact, Expanded, Hidden }

export interface Component903Props extends BaseProps {
  label?: string;
  initialMode?: Mode903;
  children?: ReactNode;
}

function computeItems903(seed: number, size: number): Item903[] {
  const items: Item903[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 50) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component903({ id, depth, className, onSelect, label = 'Component 903', initialMode = Mode903.Compact }: Component903Props) {
  const [mode, setMode] = useState<Mode903>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems903(50, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode903.Compact ? Mode903.Expanded : Mode903.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode903.Hidden) return null;

  return (
    <section className={classNames('component-903', className, mode === Mode903.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode903.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2710 id={id + '-2710'} depth={depth + 1} onSelect={onSelect} />
        <Component2711 id={id + '-2711'} depth={depth + 1} onSelect={onSelect} />
        <Component2712 id={id + '-2712'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
