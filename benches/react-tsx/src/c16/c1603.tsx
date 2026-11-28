import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4810 } from '../c48/c4810';
import { Component4811 } from '../c48/c4811';
import { Component4812 } from '../c48/c4812';

interface Item1603<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1603 { Compact, Expanded, Hidden }

export interface Component1603Props extends BaseProps {
  label?: string;
  initialMode?: Mode1603;
  children?: ReactNode;
}

function computeItems1603(seed: number, size: number): Item1603[] {
  const items: Item1603[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 591) % 997 });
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

export function Component1603({ id, depth, className, onSelect, label = 'Component 1603', initialMode = Mode1603.Compact }: Component1603Props) {
  const [mode, setMode] = useState<Mode1603>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1603(591, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1603.Compact ? Mode1603.Expanded : Mode1603.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1603.Hidden) return null;

  return (
    <section className={classNames('component-1603', className, mode === Mode1603.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1603.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4810 id={id + '-4810'} depth={depth + 1} onSelect={onSelect} />
        <Component4811 id={id + '-4811'} depth={depth + 1} onSelect={onSelect} />
        <Component4812 id={id + '-4812'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
