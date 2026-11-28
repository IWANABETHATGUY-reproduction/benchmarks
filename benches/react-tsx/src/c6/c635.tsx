import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1906 } from '../c19/c1906';
import { Component1907 } from '../c19/c1907';
import { Component1908 } from '../c19/c1908';

interface Item635<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode635 { Compact, Expanded, Hidden }

export interface Component635Props extends BaseProps {
  label?: string;
  initialMode?: Mode635;
  children?: ReactNode;
}

function computeItems635(seed: number, size: number): Item635[] {
  const items: Item635[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 906) % 997 });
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

export function Component635({ id, depth, className, onSelect, label = 'Component 635', initialMode = Mode635.Compact }: Component635Props) {
  const [mode, setMode] = useState<Mode635>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems635(906, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode635.Compact ? Mode635.Expanded : Mode635.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode635.Hidden) return null;

  return (
    <section className={classNames('component-635', className, mode === Mode635.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode635.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1906 id={id + '-1906'} depth={depth + 1} onSelect={onSelect} />
        <Component1907 id={id + '-1907'} depth={depth + 1} onSelect={onSelect} />
        <Component1908 id={id + '-1908'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
