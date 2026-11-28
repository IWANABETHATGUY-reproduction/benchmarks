import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4330 } from '../c43/c4330';
import { Component4331 } from '../c43/c4331';
import { Component4332 } from '../c43/c4332';

interface Item1443<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1443 { Compact, Expanded, Hidden }

export interface Component1443Props extends BaseProps {
  label?: string;
  initialMode?: Mode1443;
  children?: ReactNode;
}

function computeItems1443(seed: number, size: number): Item1443[] {
  const items: Item1443[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 667) % 997 });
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

export function Component1443({ id, depth, className, onSelect, label = 'Component 1443', initialMode = Mode1443.Compact }: Component1443Props) {
  const [mode, setMode] = useState<Mode1443>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1443(667, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1443.Compact ? Mode1443.Expanded : Mode1443.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1443.Hidden) return null;

  return (
    <section className={classNames('component-1443', className, mode === Mode1443.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1443.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4330 id={id + '-4330'} depth={depth + 1} onSelect={onSelect} />
        <Component4331 id={id + '-4331'} depth={depth + 1} onSelect={onSelect} />
        <Component4332 id={id + '-4332'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
