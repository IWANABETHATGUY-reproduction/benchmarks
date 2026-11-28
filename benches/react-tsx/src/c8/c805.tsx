import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2416 } from '../c24/c2416';
import { Component2417 } from '../c24/c2417';
import { Component2418 } from '../c24/c2418';

interface Item805<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode805 { Compact, Expanded, Hidden }

export interface Component805Props extends BaseProps {
  label?: string;
  initialMode?: Mode805;
  children?: ReactNode;
}

function computeItems805(seed: number, size: number): Item805[] {
  const items: Item805[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 400) % 997 });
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

export function Component805({ id, depth, className, onSelect, label = 'Component 805', initialMode = Mode805.Compact }: Component805Props) {
  const [mode, setMode] = useState<Mode805>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems805(400, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode805.Compact ? Mode805.Expanded : Mode805.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode805.Hidden) return null;

  return (
    <section className={classNames('component-805', className, mode === Mode805.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode805.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2416 id={id + '-2416'} depth={depth + 1} onSelect={onSelect} />
        <Component2417 id={id + '-2417'} depth={depth + 1} onSelect={onSelect} />
        <Component2418 id={id + '-2418'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
