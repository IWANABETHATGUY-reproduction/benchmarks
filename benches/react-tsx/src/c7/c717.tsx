import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2152 } from '../c21/c2152';
import { Component2153 } from '../c21/c2153';
import { Component2154 } from '../c21/c2154';

interface Item717<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode717 { Compact, Expanded, Hidden }

export interface Component717Props extends BaseProps {
  label?: string;
  initialMode?: Mode717;
  children?: ReactNode;
}

function computeItems717(seed: number, size: number): Item717[] {
  const items: Item717[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 742) % 997 });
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

export function Component717({ id, depth, className, onSelect, label = 'Component 717', initialMode = Mode717.Compact }: Component717Props) {
  const [mode, setMode] = useState<Mode717>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems717(742, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode717.Compact ? Mode717.Expanded : Mode717.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode717.Hidden) return null;

  return (
    <section className={classNames('component-717', className, mode === Mode717.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode717.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2152 id={id + '-2152'} depth={depth + 1} onSelect={onSelect} />
        <Component2153 id={id + '-2153'} depth={depth + 1} onSelect={onSelect} />
        <Component2154 id={id + '-2154'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
