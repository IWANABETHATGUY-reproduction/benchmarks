import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component697 } from '../c6/c697';
import { Component698 } from '../c6/c698';
import { Component699 } from '../c6/c699';

interface Item232<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode232 { Compact, Expanded, Hidden }

export interface Component232Props extends BaseProps {
  label?: string;
  initialMode?: Mode232;
  children?: ReactNode;
}

function computeItems232(seed: number, size: number): Item232[] {
  const items: Item232[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 26) % 997 });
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

export function Component232({ id, depth, className, onSelect, label = 'Component 232', initialMode = Mode232.Compact }: Component232Props) {
  const [mode, setMode] = useState<Mode232>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems232(26, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode232.Compact ? Mode232.Expanded : Mode232.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode232.Hidden) return null;

  return (
    <section className={classNames('component-232', className, mode === Mode232.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode232.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component697 id={id + '-697'} depth={depth + 1} onSelect={onSelect} />
        <Component698 id={id + '-698'} depth={depth + 1} onSelect={onSelect} />
        <Component699 id={id + '-699'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
