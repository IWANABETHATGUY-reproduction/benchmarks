import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component568 } from '../c5/c568';
import { Component569 } from '../c5/c569';
import { Component570 } from '../c5/c570';

interface Item189<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode189 { Compact, Expanded, Hidden }

export interface Component189Props extends BaseProps {
  label?: string;
  initialMode?: Mode189;
  children?: ReactNode;
}

function computeItems189(seed: number, size: number): Item189[] {
  const items: Item189[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 173) % 997 });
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

export function Component189({ id, depth, className, onSelect, label = 'Component 189', initialMode = Mode189.Compact }: Component189Props) {
  const [mode, setMode] = useState<Mode189>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems189(173, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode189.Compact ? Mode189.Expanded : Mode189.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode189.Hidden) return null;

  return (
    <section className={classNames('component-189', className, mode === Mode189.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode189.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component568 id={id + '-568'} depth={depth + 1} onSelect={onSelect} />
        <Component569 id={id + '-569'} depth={depth + 1} onSelect={onSelect} />
        <Component570 id={id + '-570'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
