import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2725 } from '../c27/c2725';
import { Component2726 } from '../c27/c2726';
import { Component2727 } from '../c27/c2727';

interface Item908<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode908 { Compact, Expanded, Hidden }

export interface Component908Props extends BaseProps {
  label?: string;
  initialMode?: Mode908;
  children?: ReactNode;
}

function computeItems908(seed: number, size: number): Item908[] {
  const items: Item908[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 661) % 997 });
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

export function Component908({ id, depth, className, onSelect, label = 'Component 908', initialMode = Mode908.Compact }: Component908Props) {
  const [mode, setMode] = useState<Mode908>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems908(661, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode908.Compact ? Mode908.Expanded : Mode908.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode908.Hidden) return null;

  return (
    <section className={classNames('component-908', className, mode === Mode908.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode908.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2725 id={id + '-2725'} depth={depth + 1} onSelect={onSelect} />
        <Component2726 id={id + '-2726'} depth={depth + 1} onSelect={onSelect} />
        <Component2727 id={id + '-2727'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
