import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1330 } from '../c13/c1330';
import { Component1331 } from '../c13/c1331';
import { Component1332 } from '../c13/c1332';

interface Item443<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode443 { Compact, Expanded, Hidden }

export interface Component443Props extends BaseProps {
  label?: string;
  initialMode?: Mode443;
  children?: ReactNode;
}

function computeItems443(seed: number, size: number): Item443[] {
  const items: Item443[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 565) % 997 });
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

export function Component443({ id, depth, className, onSelect, label = 'Component 443', initialMode = Mode443.Compact }: Component443Props) {
  const [mode, setMode] = useState<Mode443>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems443(565, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode443.Compact ? Mode443.Expanded : Mode443.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode443.Hidden) return null;

  return (
    <section className={classNames('component-443', className, mode === Mode443.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode443.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1330 id={id + '-1330'} depth={depth + 1} onSelect={onSelect} />
        <Component1331 id={id + '-1331'} depth={depth + 1} onSelect={onSelect} />
        <Component1332 id={id + '-1332'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
