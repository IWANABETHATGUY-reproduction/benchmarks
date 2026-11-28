import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component121 } from '../c1/c121';
import { Component122 } from '../c1/c122';
import { Component123 } from '../c1/c123';

interface Item40<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode40 { Compact, Expanded, Hidden }

export interface Component40Props extends BaseProps {
  label?: string;
  initialMode?: Mode40;
  children?: ReactNode;
}

function computeItems40(seed: number, size: number): Item40[] {
  const items: Item40[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 413) % 997 });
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

export function Component40({ id, depth, className, onSelect, label = 'Component 40', initialMode = Mode40.Compact }: Component40Props) {
  const [mode, setMode] = useState<Mode40>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems40(413, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode40.Compact ? Mode40.Expanded : Mode40.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode40.Hidden) return null;

  return (
    <section className={classNames('component-40', className, mode === Mode40.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode40.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component121 id={id + '-121'} depth={depth + 1} onSelect={onSelect} />
        <Component122 id={id + '-122'} depth={depth + 1} onSelect={onSelect} />
        <Component123 id={id + '-123'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
