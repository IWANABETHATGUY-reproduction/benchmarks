import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4906 } from '../c49/c4906';
import { Component4907 } from '../c49/c4907';
import { Component4908 } from '../c49/c4908';

interface Item1635<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1635 { Compact, Expanded, Hidden }

export interface Component1635Props extends BaseProps {
  label?: string;
  initialMode?: Mode1635;
  children?: ReactNode;
}

function computeItems1635(seed: number, size: number): Item1635[] {
  const items: Item1635[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 321) % 997 });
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

export function Component1635({ id, depth, className, onSelect, label = 'Component 1635', initialMode = Mode1635.Compact }: Component1635Props) {
  const [mode, setMode] = useState<Mode1635>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1635(321, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1635.Compact ? Mode1635.Expanded : Mode1635.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1635.Hidden) return null;

  return (
    <section className={classNames('component-1635', className, mode === Mode1635.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1635.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4906 id={id + '-4906'} depth={depth + 1} onSelect={onSelect} />
        <Component4907 id={id + '-4907'} depth={depth + 1} onSelect={onSelect} />
        <Component4908 id={id + '-4908'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
