import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1810 } from '../c18/c1810';
import { Component1811 } from '../c18/c1811';
import { Component1812 } from '../c18/c1812';

interface Item603<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode603 { Compact, Expanded, Hidden }

export interface Component603Props extends BaseProps {
  label?: string;
  initialMode?: Mode603;
  children?: ReactNode;
}

function computeItems603(seed: number, size: number): Item603[] {
  const items: Item603[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 611) % 997 });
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

export function Component603({ id, depth, className, onSelect, label = 'Component 603', initialMode = Mode603.Compact }: Component603Props) {
  const [mode, setMode] = useState<Mode603>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems603(611, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode603.Compact ? Mode603.Expanded : Mode603.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode603.Hidden) return null;

  return (
    <section className={classNames('component-603', className, mode === Mode603.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode603.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1810 id={id + '-1810'} depth={depth + 1} onSelect={onSelect} />
        <Component1811 id={id + '-1811'} depth={depth + 1} onSelect={onSelect} />
        <Component1812 id={id + '-1812'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
