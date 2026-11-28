import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4549 } from '../c45/c4549';
import { Component4550 } from '../c45/c4550';
import { Component4551 } from '../c45/c4551';

interface Item1516<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1516 { Compact, Expanded, Hidden }

export interface Component1516Props extends BaseProps {
  label?: string;
  initialMode?: Mode1516;
  children?: ReactNode;
}

function computeItems1516(seed: number, size: number): Item1516[] {
  const items: Item1516[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 191) % 997 });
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

export function Component1516({ id, depth, className, onSelect, label = 'Component 1516', initialMode = Mode1516.Compact }: Component1516Props) {
  const [mode, setMode] = useState<Mode1516>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1516(191, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1516.Compact ? Mode1516.Expanded : Mode1516.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1516.Hidden) return null;

  return (
    <section className={classNames('component-1516', className, mode === Mode1516.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1516.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4549 id={id + '-4549'} depth={depth + 1} onSelect={onSelect} />
        <Component4550 id={id + '-4550'} depth={depth + 1} onSelect={onSelect} />
        <Component4551 id={id + '-4551'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
